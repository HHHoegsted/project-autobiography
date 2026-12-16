"""Database models for publication-controlled profile and contact content."""

import uuid

from sqlalchemy import CheckConstraint, Integer, String, Text, Uuid
from sqlalchemy.orm import Mapped, mapped_column

from app.models.base import Base


class ProfileContent(Base):
    """A singleton profile and contact record."""

    __tablename__ = "profile_content"
    __table_args__ = (
        CheckConstraint("id = 1", name="ck_profile_content_singleton"),
        CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_profile_content_publication_status",
        ),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, default=1)
    display_name: Mapped[str | None] = mapped_column(String(255), nullable=True)
    professional_title: Mapped[str | None] = mapped_column(
        String(255), nullable=True
    )
    summary_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    summary_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    about_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    about_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    email: Mapped[str | None] = mapped_column(String(320), nullable=True)
    location: Mapped[str | None] = mapped_column(String(255), nullable=True)
    publication_status: Mapped[str] = mapped_column(
        String(16), nullable=False, default="DRAFT", server_default="DRAFT"
    )


class ProfileLink(Base):
    """A publication-controlled professional profile link."""

    __tablename__ = "profile_links"
    __table_args__ = (
        CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_profile_link_publication_status",
        ),
        CheckConstraint(
            "display_order >= 0",
            name="ck_profile_link_display_order_non_negative",
        ),
    )

    id: Mapped[uuid.UUID] = mapped_column(Uuid(as_uuid=True), primary_key=True)
    label: Mapped[str] = mapped_column(String(255), nullable=False)
    url: Mapped[str] = mapped_column(String(2048), nullable=False)
    display_order: Mapped[int] = mapped_column(
        Integer, nullable=False, default=0, server_default="0"
    )
    publication_status: Mapped[str] = mapped_column(
        String(16), nullable=False, default="DRAFT", server_default="DRAFT"
    )
