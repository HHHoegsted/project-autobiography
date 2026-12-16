"""Public and authenticated profile/contact content endpoints."""

import uuid
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Response, status
from pydantic import AnyHttpUrl, BaseModel, ConfigDict, Field
from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.auth import (
    SESSION_COOKIE,
    AdminSession,
    create_session,
    require_admin,
    verify_password,
)
from app.config import get_settings
from app.db import get_db
from app.models.profile import ProfileContent, ProfileLink

router = APIRouter(prefix="/resume", tags=["profile"])
admin_router = APIRouter(prefix="/admin", tags=["admin"])


class ProfileResponse(BaseModel):
    """Public profile and contact content."""

    display_name: str | None
    professional_title: str | None
    summary_da: str | None
    summary_en: str | None
    about_da: str | None
    about_en: str | None
    email: str | None
    location: str | None

    model_config = ConfigDict(from_attributes=True)


class ProfileLinkResponse(BaseModel):
    """Public professional profile link."""

    id: uuid.UUID
    label: str
    url: str
    display_order: int

    model_config = ConfigDict(from_attributes=True)


class PublicProfileResponse(BaseModel):
    """Publication-filtered profile response."""

    profile: ProfileResponse | None
    links: list[ProfileLinkResponse]


class LoginRequest(BaseModel):
    """Administration login credentials."""

    username: str = Field(min_length=1, max_length=255)
    password: str = Field(min_length=1, max_length=1024)


class ProfileUpdate(BaseModel):
    """Editable profile and contact fields."""

    display_name: str | None = Field(default=None, max_length=255)
    professional_title: str | None = Field(default=None, max_length=255)
    summary_da: str | None = None
    summary_en: str | None = None
    about_da: str | None = None
    about_en: str | None = None
    email: str | None = Field(default=None, max_length=320)
    location: str | None = Field(default=None, max_length=255)
    publication_status: Literal["DRAFT", "PUBLISHED"] = "DRAFT"

    model_config = ConfigDict(from_attributes=True)


class LinkUpdate(BaseModel):
    """Editable professional profile link."""

    id: uuid.UUID | None = None
    label: str = Field(min_length=1, max_length=255)
    url: AnyHttpUrl
    display_order: int = Field(default=0, ge=0)
    publication_status: Literal["DRAFT", "PUBLISHED"] = "DRAFT"

    model_config = ConfigDict(from_attributes=True)


class AdminContentResponse(BaseModel):
    """Complete authenticated profile/contact content."""

    profile: ProfileUpdate
    links: list[LinkUpdate]


@router.get("/profile", response_model=PublicProfileResponse)
def get_public_profile(db: Session = Depends(get_db)) -> PublicProfileResponse:
    """Return only published profile and professional link content."""
    profile = db.scalar(
        select(ProfileContent).where(
            ProfileContent.id == 1,
            ProfileContent.publication_status == "PUBLISHED",
        )
    )
    links = db.scalars(
        select(ProfileLink)
        .where(ProfileLink.publication_status == "PUBLISHED")
        .order_by(ProfileLink.display_order, ProfileLink.id)
    ).all()
    return PublicProfileResponse(
        profile=ProfileResponse.model_validate(profile) if profile else None,
        links=[ProfileLinkResponse.model_validate(link) for link in links],
    )


@admin_router.post("/login")
def login(
    credentials: LoginRequest,
    response: Response,
) -> dict[str, str]:
    """Authenticate the configured administrator and issue a session cookie."""
    settings = get_settings()
    if not settings.admin_password_hash or not settings.admin_session_secret:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Administration authentication is not configured",
        )
    if (
        credentials.username != settings.admin_username
        or not verify_password(credentials.password, settings.admin_password_hash)
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid administration credentials",
        )
    response.set_cookie(
        SESSION_COOKIE,
        create_session(
            settings.admin_username,
            settings.admin_session_secret,
            settings.admin_session_ttl_seconds,
        ),
        httponly=True,
        max_age=settings.admin_session_ttl_seconds,
        samesite="lax",
        secure=settings.admin_session_secure,
    )
    return {"status": "authenticated"}


@admin_router.post("/logout")
def logout(response: Response) -> dict[str, str]:
    """Clear the administration session cookie."""
    response.delete_cookie(SESSION_COOKIE)
    return {"status": "logged_out"}


@admin_router.get("/content", response_model=AdminContentResponse)
def get_admin_content(
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminContentResponse:
    """Return draft and published profile/contact content to an administrator."""
    profile = db.get(ProfileContent, 1) or ProfileContent(
        id=1, publication_status="DRAFT"
    )
    links = db.scalars(
        select(ProfileLink).order_by(ProfileLink.display_order, ProfileLink.id)
    ).all()
    return AdminContentResponse(
        profile=ProfileUpdate.model_validate(profile),
        links=[LinkUpdate.model_validate(link) for link in links],
    )


@admin_router.put("/content", response_model=AdminContentResponse)
def update_admin_content(
    content: AdminContentResponse,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminContentResponse:
    """Replace profile/contact content in one transaction."""
    profile = db.get(ProfileContent, 1)
    if profile is None:
        profile = ProfileContent(id=1, publication_status="DRAFT")
        db.add(profile)
    for field, value in content.profile.model_dump().items():
        setattr(profile, field, value)

    db.execute(delete(ProfileLink))
    for link in content.links:
        db.add(
            ProfileLink(
                id=link.id or uuid.uuid4(),
                label=link.label,
                url=str(link.url),
                display_order=link.display_order,
                publication_status=link.publication_status,
            )
        )
    db.commit()
    return AdminContentResponse(
        profile=ProfileUpdate.model_validate(profile),
        links=[
            LinkUpdate.model_validate(link)
            for link in db.scalars(
                select(ProfileLink).order_by(
                    ProfileLink.display_order, ProfileLink.id
                )
            ).all()
        ],
    )


@admin_router.get("/session")
def get_admin_session(
    _: AdminSession = Depends(require_admin),
) -> dict[str, str]:
    """Confirm that the current administration session is valid."""
    return {"status": "authenticated"}
