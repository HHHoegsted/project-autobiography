"""Public résumé content endpoints."""

from datetime import date as Date
from typing import Any, Literal, cast
from uuid import UUID, uuid4

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, ConfigDict, Field, model_validator
from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.auth import AdminSession, require_admin
from app.db import get_db
from app.models.content import (
    CompetencyRecord,
    EducationRecord,
    EmploymentRecord,
    ProjectRecord,
    competency_education,
    competency_employment,
    competency_project,
)

router = APIRouter(prefix="/resume", tags=["resume"])
admin_router = APIRouter(prefix="/admin", tags=["admin"])


class ResumeDate(BaseModel):
    """A date and the precision supported by the source record."""

    value: Date | None
    precision: str

    model_config = ConfigDict(from_attributes=True)


class EducationResponse(BaseModel):
    """Public education record without private source metadata."""

    id: UUID
    title: str
    description_da: str | None
    description_en: str | None
    category: str
    group_label: str | None
    date: ResumeDate
    period_start: Date | None
    period_end: Date | None
    display_order: int


class EmploymentResponse(BaseModel):
    """Public employment record without private source metadata."""

    id: UUID
    title: str | None
    organisation: str | None
    responsibilities_da: str | None
    responsibilities_en: str | None
    achievements_da: str | None
    achievements_en: str | None
    start_date: ResumeDate
    end_date: ResumeDate
    display_order: int


class EducationListResponse(BaseModel):
    """Published education records in deterministic order."""

    items: list[EducationResponse]


class EmploymentListResponse(BaseModel):
    """Published employment records in deterministic order."""

    items: list[EmploymentResponse]


class CompetencyEmploymentEvidence(BaseModel):
    """Published employment evidence attached to a competency."""

    id: UUID
    title: str | None
    organisation: str | None


class CompetencyEducationEvidence(BaseModel):
    """Published education evidence attached to a competency."""

    id: UUID
    title: str


class CompetencyProjectEvidence(BaseModel):
    """Published project evidence attached to a competency."""

    id: UUID
    slug: str
    title: str


class CompetencyResponse(BaseModel):
    """Public competency with publication-safe evidence."""

    id: UUID
    slug: str
    name_da: str
    name_en: str
    description_da: str | None
    description_en: str | None
    category: str
    display_order: int
    employment_evidence: list[CompetencyEmploymentEvidence]
    education_evidence: list[CompetencyEducationEvidence]
    project_evidence: list[CompetencyProjectEvidence]


class CompetencyListResponse(BaseModel):
    """Published competencies in deterministic order."""

    items: list[CompetencyResponse]


class ProjectResponse(BaseModel):
    """Public published project case study."""

    id: UUID
    slug: str
    title_da: str
    title_en: str
    summary_da: str | None
    summary_en: str | None
    problem_da: str | None
    problem_en: str | None
    solution_da: str | None
    solution_en: str | None
    outcomes_da: str | None
    outcomes_en: str | None
    architecture_da: str | None
    architecture_en: str | None
    challenges_da: str | None
    challenges_en: str | None
    lessons_learned_da: str | None
    lessons_learned_en: str | None
    technologies: str | None
    repository_url: str | None
    display_order: int

    model_config = ConfigDict(from_attributes=True)


class ProjectListResponse(BaseModel):
    """Published projects in deterministic order."""

    items: list[ProjectResponse]


EducationCategory = Literal["EDUCATION", "MODULE", "COURSE"]
EducationPrecision = Literal["DAY", "MONTH", "YEAR", "UNKNOWN"]
EmploymentPrecision = Literal["DAY", "MONTH", "YEAR", "UNKNOWN"]
PublicationStatus = Literal["DRAFT", "PUBLISHED"]


class AdminEducationInput(BaseModel):
    """Editable education record for an authenticated administrator."""

    title: str = Field(min_length=1, max_length=255)
    description_da: str | None = None
    description_en: str | None = None
    category: EducationCategory
    group_label: str | None = Field(default=None, max_length=255)
    date_value: Date | None = None
    date_precision: EducationPrecision = "UNKNOWN"
    period_start: Date | None = None
    period_end: Date | None = None
    display_order: int = Field(default=0, ge=0)
    publication_status: PublicationStatus = "DRAFT"
    source_document_reference: str | None = None

    model_config = ConfigDict(from_attributes=True)

    @model_validator(mode="after")
    def validate_record(self) -> "AdminEducationInput":
        """Enforce education date and display consistency rules."""
        if (self.date_precision == "UNKNOWN") != (self.date_value is None):
            raise ValueError("Date and precision must agree")
        if (
            self.period_start is not None
            and self.period_end is not None
            and self.period_start > self.period_end
        ):
            raise ValueError("Period start must not be after period end")
        return self


class AdminEducationResponse(AdminEducationInput):
    """Editable education record with its stable identifier."""

    id: UUID


class AdminEducationListResponse(BaseModel):
    """All education records for an authenticated administrator."""

    items: list[AdminEducationResponse]


class AdminEmploymentInput(BaseModel):
    """Editable employment record for an authenticated administrator."""

    title: str = Field(min_length=1, max_length=255)
    organisation: str | None = Field(default=None, max_length=255)
    start_date: Date | None = None
    start_date_precision: EmploymentPrecision = "UNKNOWN"
    end_date: Date | None = None
    end_date_precision: EmploymentPrecision = "UNKNOWN"
    seniority_date: Date | None = None
    probation_end_date: Date | None = None
    responsibilities_da: str | None = None
    responsibilities_en: str | None = None
    achievements_da: str | None = None
    achievements_en: str | None = None
    display_order: int = Field(default=0, ge=0)
    publication_status: PublicationStatus = "DRAFT"
    source_document_reference: str | None = None

    model_config = ConfigDict(from_attributes=True)

    @model_validator(mode="after")
    def validate_record(self) -> "AdminEmploymentInput":
        """Enforce résumé display and date consistency rules."""
        if not self.title[0].isupper():
            raise ValueError("Employment title must start with an uppercase letter")
        if (self.start_date_precision == "UNKNOWN") != (self.start_date is None):
            raise ValueError("Start date and precision must agree")
        if (self.end_date_precision == "UNKNOWN") != (self.end_date is None):
            raise ValueError("End date and precision must agree")
        if (
            self.start_date is not None
            and self.end_date is not None
            and self.start_date > self.end_date
        ):
            raise ValueError("Start date must not be after end date")
        if (
            self.start_date is not None
            and self.probation_end_date is not None
            and self.start_date > self.probation_end_date
        ):
            raise ValueError("Start date must not be after probation end date")
        return self


class AdminEmploymentResponse(AdminEmploymentInput):
    """Editable employment record with its stable identifier."""

    id: UUID


class AdminEmploymentListResponse(BaseModel):
    """All employment records for an authenticated administrator."""

    items: list[AdminEmploymentResponse]


class AdminCompetencyInput(BaseModel):
    """Editable competency and its evidence relationships."""

    slug: str = Field(
        min_length=1,
        max_length=120,
        pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$",
    )
    name_da: str = Field(min_length=1, max_length=255)
    name_en: str = Field(min_length=1, max_length=255)
    description_da: str | None = None
    description_en: str | None = None
    category: str = Field(min_length=1, max_length=64)
    display_order: int = Field(default=0, ge=0)
    publication_status: PublicationStatus = "DRAFT"
    employment_ids: list[UUID] = Field(default_factory=list)
    education_ids: list[UUID] = Field(default_factory=list)
    project_ids: list[UUID] = Field(default_factory=list)

    @model_validator(mode="after")
    def validate_unique_evidence(self) -> "AdminCompetencyInput":
        """Reject duplicate relationship identifiers."""
        if len(self.employment_ids) != len(set(self.employment_ids)):
            raise ValueError("Employment evidence must not contain duplicates")
        if len(self.education_ids) != len(set(self.education_ids)):
            raise ValueError("Education evidence must not contain duplicates")
        if len(self.project_ids) != len(set(self.project_ids)):
            raise ValueError("Project evidence must not contain duplicates")
        return self


class AdminCompetencyResponse(AdminCompetencyInput):
    """Editable competency with its stable identifier."""

    id: UUID


class AdminCompetencyListResponse(BaseModel):
    """All competencies for an authenticated administrator."""

    items: list[AdminCompetencyResponse]


class AdminProjectInput(BaseModel):
    """Editable project case study for an authenticated administrator."""

    slug: str = Field(
        min_length=1,
        max_length=120,
        pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$",
    )
    title_da: str = Field(min_length=1, max_length=255)
    title_en: str = Field(min_length=1, max_length=255)
    summary_da: str | None = None
    summary_en: str | None = None
    problem_da: str | None = None
    problem_en: str | None = None
    solution_da: str | None = None
    solution_en: str | None = None
    outcomes_da: str | None = None
    outcomes_en: str | None = None
    architecture_da: str | None = None
    architecture_en: str | None = None
    challenges_da: str | None = None
    challenges_en: str | None = None
    lessons_learned_da: str | None = None
    lessons_learned_en: str | None = None
    technologies: str | None = None
    repository_url: str | None = Field(default=None, max_length=500)
    display_order: int = Field(default=0, ge=0)
    publication_status: PublicationStatus = "DRAFT"

    model_config = ConfigDict(from_attributes=True)


class AdminProjectResponse(AdminProjectInput):
    """Editable project case study with its stable identifier."""

    id: UUID


class AdminProjectListResponse(BaseModel):
    """All project records for an authenticated administrator."""

    items: list[AdminProjectResponse]


ContentRecordType = Literal["education", "employment", "competency", "project"]


class ContentReadinessItem(BaseModel):
    """Publication-readiness information for one administrative record."""

    id: UUID
    record_type: ContentRecordType
    label: str
    publication_status: PublicationStatus
    missing_fields: list[str]
    source_document_reference: str | None
    preview_path: str


class ContentReadinessResponse(BaseModel):
    """Publication-readiness information for all résumé records."""

    items: list[ContentReadinessItem]


PreviewRecordType = Literal["education", "employment", "competency", "project"]


class AdminPreviewResponse(BaseModel):
    """Authenticated preview of one record in its public response shape."""

    id: UUID
    record_type: PreviewRecordType
    content: dict[str, Any]


def _missing_fields(values: dict[str, str | None]) -> list[str]:
    """Return field names whose values are absent or whitespace-only."""
    return [
        field for field, value in values.items() if not value or not value.strip()
    ]


def _content_readiness_item(
    record_id: UUID,
    record_type: ContentRecordType,
    label: str,
    publication_status: str,
    missing_fields: list[str],
    source_document_reference: str | None,
) -> ContentReadinessItem:
    """Build a readiness item while preserving the database record's metadata."""
    return ContentReadinessItem(
        id=record_id,
        record_type=record_type,
        label=label,
        publication_status=cast(PublicationStatus, publication_status),
        missing_fields=missing_fields,
        source_document_reference=source_document_reference,
        preview_path=f"/admin/preview/{record_type}/{record_id}",
    )


def _project_response(record: ProjectRecord) -> ProjectResponse:
    """Build a public project response from a database record."""
    return ProjectResponse.model_validate(record)


def _admin_project_response(record: ProjectRecord) -> AdminProjectResponse:
    """Build an administrator project response from a database record."""
    return AdminProjectResponse.model_validate(record)


@router.get("/education", response_model=EducationListResponse)
def list_education(db: Session = Depends(get_db)) -> EducationListResponse:
    """Return only published education records."""
    records = db.scalars(
        select(EducationRecord)
        .where(EducationRecord.publication_status == "PUBLISHED")
        .order_by(
            EducationRecord.date_value.asc().nulls_last(),
            EducationRecord.display_order,
            EducationRecord.id,
        )
    ).all()
    return EducationListResponse(
        items=[
            EducationResponse(
                id=record.id,
                title=record.title,
                description_da=record.description_da,
                description_en=record.description_en,
                category=record.category,
                group_label=record.group_label,
                date=ResumeDate(
                    value=record.date_value, precision=record.date_precision
                ),
                period_start=record.period_start,
                period_end=record.period_end,
                display_order=record.display_order,
            )
            for record in records
        ]
    )


@router.get("/employment", response_model=EmploymentListResponse)
def list_employment(db: Session = Depends(get_db)) -> EmploymentListResponse:
    """Return only published employment records."""
    records = db.scalars(
        select(EmploymentRecord)
        .where(EmploymentRecord.publication_status == "PUBLISHED")
        .order_by(
            EmploymentRecord.start_date.asc().nulls_last(),
            EmploymentRecord.display_order,
            EmploymentRecord.id,
        )
    ).all()
    return EmploymentListResponse(
        items=[
            EmploymentResponse(
                id=record.id,
                title=record.title,
                organisation=record.organisation,
                responsibilities_da=record.responsibilities_da,
                responsibilities_en=record.responsibilities_en,
                achievements_da=record.achievements_da,
                achievements_en=record.achievements_en,
                start_date=ResumeDate(
                    value=record.start_date, precision=record.start_date_precision
                ),
                end_date=ResumeDate(
                    value=record.end_date, precision=record.end_date_precision
                ),
                display_order=record.display_order,
            )
            for record in records
        ]
    )


def _public_competency_response(
    record: CompetencyRecord, db: Session
) -> CompetencyResponse:
    """Build a competency response while filtering related records by publication."""
    employment = db.scalars(
        select(EmploymentRecord)
        .join(
            competency_employment,
            competency_employment.c.employment_id == EmploymentRecord.id,
        )
        .where(
            competency_employment.c.competency_id == record.id,
            EmploymentRecord.publication_status == "PUBLISHED",
        )
        .order_by(
            EmploymentRecord.start_date.asc().nulls_last(),
            EmploymentRecord.id,
        )
    ).all()
    education = db.scalars(
        select(EducationRecord)
        .join(
            competency_education,
            competency_education.c.education_id == EducationRecord.id,
        )
        .where(
            competency_education.c.competency_id == record.id,
            EducationRecord.publication_status == "PUBLISHED",
        )
        .order_by(
            EducationRecord.date_value.asc().nulls_last(),
            EducationRecord.id,
        )
    ).all()
    projects = db.scalars(
        select(ProjectRecord)
        .join(
            competency_project,
            competency_project.c.project_id == ProjectRecord.id,
        )
        .where(
            competency_project.c.competency_id == record.id,
            ProjectRecord.publication_status == "PUBLISHED",
        )
        .order_by(
            ProjectRecord.display_order,
            ProjectRecord.title_en,
            ProjectRecord.id,
        )
    ).all()
    return CompetencyResponse(
        id=record.id,
        slug=record.slug,
        name_da=record.name_da,
        name_en=record.name_en,
        description_da=record.description_da,
        description_en=record.description_en,
        category=record.category,
        display_order=record.display_order,
        employment_evidence=[
            CompetencyEmploymentEvidence(
                id=item.id, title=item.title, organisation=item.organisation
            )
            for item in employment
        ],
        education_evidence=[
            CompetencyEducationEvidence(id=item.id, title=item.title)
            for item in education
        ],
        project_evidence=[
            CompetencyProjectEvidence(
                id=item.id,
                slug=item.slug,
                title=item.title_en,
            )
            for item in projects
        ],
    )


@router.get("/competencies", response_model=CompetencyListResponse)
def list_competencies(db: Session = Depends(get_db)) -> CompetencyListResponse:
    """Return published competencies and only published evidence."""
    records = db.scalars(
        select(CompetencyRecord)
        .where(CompetencyRecord.publication_status == "PUBLISHED")
        .order_by(
            CompetencyRecord.display_order,
            CompetencyRecord.category,
            CompetencyRecord.id,
        )
    ).all()
    return CompetencyListResponse(
        items=[_public_competency_response(record, db) for record in records]
    )


@router.get("/projects", response_model=ProjectListResponse)
def list_projects(db: Session = Depends(get_db)) -> ProjectListResponse:
    """Return only published project case studies."""
    records = db.scalars(
        select(ProjectRecord)
        .where(ProjectRecord.publication_status == "PUBLISHED")
        .order_by(ProjectRecord.display_order, ProjectRecord.title_en, ProjectRecord.id)
    ).all()
    return ProjectListResponse(items=[_project_response(record) for record in records])


@router.get("/projects/{slug}", response_model=ProjectResponse)
def get_project(slug: str, db: Session = Depends(get_db)) -> ProjectResponse:
    """Return one published project case study by stable slug."""
    record = db.scalar(
        select(ProjectRecord).where(
            ProjectRecord.slug == slug,
            ProjectRecord.publication_status == "PUBLISHED",
        )
    )
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )
    return _project_response(record)


@router.get("/competencies/{slug}", response_model=CompetencyResponse)
def get_competency(slug: str, db: Session = Depends(get_db)) -> CompetencyResponse:
    """Return one published competency by stable slug."""
    record = db.scalar(
        select(CompetencyRecord).where(
            CompetencyRecord.slug == slug,
            CompetencyRecord.publication_status == "PUBLISHED",
        )
    )
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Competency not found",
        )
    return _public_competency_response(record, db)


@admin_router.get(
    "/education",
    response_model=AdminEducationListResponse,
)
def list_admin_education(
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminEducationListResponse:
    """Return all education records for an authenticated administrator."""
    records = db.scalars(
        select(EducationRecord).order_by(
            EducationRecord.date_value.asc().nulls_last(),
            EducationRecord.display_order,
            EducationRecord.id,
        )
    ).all()
    return AdminEducationListResponse(
        items=[AdminEducationResponse.model_validate(record) for record in records]
    )


@admin_router.post(
    "/education",
    response_model=AdminEducationResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_admin_education(
    content: AdminEducationInput,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminEducationResponse:
    """Create an education record for an authenticated administrator."""
    record = EducationRecord(id=uuid4(), **content.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return AdminEducationResponse.model_validate(record)


@admin_router.put(
    "/education/{record_id}",
    response_model=AdminEducationResponse,
)
def update_admin_education(
    record_id: UUID,
    content: AdminEducationInput,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminEducationResponse:
    """Update an education record for an authenticated administrator."""
    record = db.get(EducationRecord, record_id)
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Education record not found",
        )
    for field, value in content.model_dump().items():
        setattr(record, field, value)
    db.commit()
    db.refresh(record)
    return AdminEducationResponse.model_validate(record)


@admin_router.delete("/education/{record_id}")
def delete_admin_education(
    record_id: UUID,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> dict[str, str]:
    """Delete an education record for an authenticated administrator."""
    record = db.get(EducationRecord, record_id)
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Education record not found",
        )
    db.delete(record)
    db.commit()
    return {"status": "deleted"}


@admin_router.get(
    "/employment",
    response_model=AdminEmploymentListResponse,
)
def list_admin_employment(
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminEmploymentListResponse:
    """Return all employment records to an authenticated administrator."""
    records = db.scalars(
        select(EmploymentRecord).order_by(
            EmploymentRecord.start_date.asc().nulls_last(),
            EmploymentRecord.display_order,
            EmploymentRecord.id,
        )
    ).all()
    return AdminEmploymentListResponse(
        items=[AdminEmploymentResponse.model_validate(record) for record in records]
    )


@admin_router.post(
    "/employment",
    response_model=AdminEmploymentResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_admin_employment(
    content: AdminEmploymentInput,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminEmploymentResponse:
    """Create an employment record for an authenticated administrator."""
    record = EmploymentRecord(id=uuid4(), **content.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return AdminEmploymentResponse.model_validate(record)


@admin_router.put(
    "/employment/{record_id}",
    response_model=AdminEmploymentResponse,
)
def update_admin_employment(
    record_id: UUID,
    content: AdminEmploymentInput,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminEmploymentResponse:
    """Update an employment record for an authenticated administrator."""
    record = db.get(EmploymentRecord, record_id)
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employment record not found",
        )
    for field, value in content.model_dump().items():
        setattr(record, field, value)
    db.commit()
    db.refresh(record)
    return AdminEmploymentResponse.model_validate(record)


@admin_router.delete("/employment/{record_id}")
def delete_admin_employment(
    record_id: UUID,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> dict[str, str]:
    """Delete an employment record for an authenticated administrator."""
    record = db.get(EmploymentRecord, record_id)
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employment record not found",
        )
    db.delete(record)
    db.commit()
    return {"status": "deleted"}


def _admin_competency_response(
    record: CompetencyRecord, db: Session
) -> AdminCompetencyResponse:
    """Build an administrator response including all evidence identifiers."""
    employment_ids: list[UUID] = list(
        db.scalars(
            select(competency_employment.c.employment_id)
            .where(competency_employment.c.competency_id == record.id)
            .order_by(competency_employment.c.employment_id)
        ).all()
    )
    education_ids: list[UUID] = list(
        db.scalars(
            select(competency_education.c.education_id)
            .where(competency_education.c.competency_id == record.id)
            .order_by(competency_education.c.education_id)
        ).all()
    )
    project_ids: list[UUID] = list(
        db.scalars(
            select(competency_project.c.project_id)
            .where(competency_project.c.competency_id == record.id)
            .order_by(competency_project.c.project_id)
        ).all()
    )
    return AdminCompetencyResponse(
        id=record.id,
        slug=record.slug,
        name_da=record.name_da,
        name_en=record.name_en,
        description_da=record.description_da,
        description_en=record.description_en,
        category=record.category,
        display_order=record.display_order,
        publication_status=record.publication_status,
        employment_ids=employment_ids,
        education_ids=education_ids,
        project_ids=project_ids,
    )


def _validate_competency_evidence(
    content: AdminCompetencyInput, db: Session
) -> None:
    """Ensure every administrator-selected evidence record exists."""
    existing_employment_ids = set(
        db.scalars(
            select(EmploymentRecord.id).where(
                EmploymentRecord.id.in_(content.employment_ids)
            )
        ).all()
    )
    if len(existing_employment_ids) != len(content.employment_ids):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Every employment evidence record must exist",
        )
    existing_education_ids = set(
        db.scalars(
            select(EducationRecord.id).where(
                EducationRecord.id.in_(content.education_ids)
            )
        ).all()
    )
    if len(existing_education_ids) != len(content.education_ids):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Every education evidence record must exist",
        )
    existing_project_ids = set(
        db.scalars(
            select(ProjectRecord.id).where(ProjectRecord.id.in_(content.project_ids))
        ).all()
    )
    if len(existing_project_ids) != len(content.project_ids):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Every project evidence record must exist",
        )


def _replace_competency_evidence(
    record_id: UUID, content: AdminCompetencyInput, db: Session
) -> None:
    """Replace both evidence relationship sets in the current transaction."""
    db.execute(
        delete(competency_employment).where(
            competency_employment.c.competency_id == record_id
        )
    )
    db.execute(
        delete(competency_education).where(
            competency_education.c.competency_id == record_id
        )
    )
    db.execute(
        delete(competency_project).where(
            competency_project.c.competency_id == record_id
        )
    )
    if content.employment_ids:
        db.execute(
            competency_employment.insert(),
            [
                {"competency_id": record_id, "employment_id": employment_id}
                for employment_id in content.employment_ids
            ],
        )
    if content.education_ids:
        db.execute(
            competency_education.insert(),
            [
                {"competency_id": record_id, "education_id": education_id}
                for education_id in content.education_ids
            ],
        )
    if content.project_ids:
        db.execute(
            competency_project.insert(),
            [
                {"competency_id": record_id, "project_id": project_id}
                for project_id in content.project_ids
            ],
        )


@admin_router.get(
    "/competencies",
    response_model=AdminCompetencyListResponse,
)
def list_admin_competencies(
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminCompetencyListResponse:
    """Return all competencies for an authenticated administrator."""
    records = db.scalars(
        select(CompetencyRecord).order_by(
            CompetencyRecord.display_order,
            CompetencyRecord.category,
            CompetencyRecord.id,
        )
    ).all()
    return AdminCompetencyListResponse(
        items=[_admin_competency_response(record, db) for record in records]
    )


@admin_router.post(
    "/competencies",
    response_model=AdminCompetencyResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_admin_competency(
    content: AdminCompetencyInput,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminCompetencyResponse:
    """Create a competency and its evidence relationships."""
    _validate_competency_evidence(content, db)
    if db.scalar(
        select(CompetencyRecord.id).where(CompetencyRecord.slug == content.slug)
    ):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Competency slug already exists",
        )
    record = CompetencyRecord(
        id=uuid4(),
        slug=content.slug,
        name_da=content.name_da,
        name_en=content.name_en,
        description_da=content.description_da,
        description_en=content.description_en,
        category=content.category,
        display_order=content.display_order,
        publication_status=content.publication_status,
    )
    db.add(record)
    db.flush()
    _replace_competency_evidence(record.id, content, db)
    db.commit()
    db.refresh(record)
    return _admin_competency_response(record, db)


@admin_router.put(
    "/competencies/{record_id}",
    response_model=AdminCompetencyResponse,
)
def update_admin_competency(
    record_id: UUID,
    content: AdminCompetencyInput,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminCompetencyResponse:
    """Update a competency and replace its evidence relationships."""
    record = db.get(CompetencyRecord, record_id)
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Competency not found",
        )
    _validate_competency_evidence(content, db)
    duplicate = db.scalar(
        select(CompetencyRecord.id).where(
            CompetencyRecord.slug == content.slug,
            CompetencyRecord.id != record_id,
        )
    )
    if duplicate:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Competency slug already exists",
        )
    for field in (
        "slug",
        "name_da",
        "name_en",
        "description_da",
        "description_en",
        "category",
        "display_order",
        "publication_status",
    ):
        setattr(record, field, getattr(content, field))
    _replace_competency_evidence(record_id, content, db)
    db.commit()
    db.refresh(record)
    return _admin_competency_response(record, db)


@admin_router.delete("/competencies/{record_id}")
def delete_admin_competency(
    record_id: UUID,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> dict[str, str]:
    """Delete a competency and its evidence relationships."""
    record = db.get(CompetencyRecord, record_id)
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Competency not found",
        )
    db.delete(record)
    db.commit()
    return {"status": "deleted"}


@admin_router.get(
    "/projects",
    response_model=AdminProjectListResponse,
)
def list_admin_projects(
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminProjectListResponse:
    """Return all project records for an authenticated administrator."""
    records = db.scalars(
        select(ProjectRecord).order_by(
            ProjectRecord.display_order,
            ProjectRecord.title_en,
            ProjectRecord.id,
        )
    ).all()
    return AdminProjectListResponse(
        items=[_admin_project_response(record) for record in records]
    )


@admin_router.get(
    "/content-readiness",
    response_model=ContentReadinessResponse,
)
def get_content_readiness(
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> ContentReadinessResponse:
    """Return completeness information for authenticated content review."""
    education = db.scalars(
        select(EducationRecord).order_by(
            EducationRecord.display_order,
            EducationRecord.title,
            EducationRecord.id,
        )
    ).all()
    employment = db.scalars(
        select(EmploymentRecord).order_by(
            EmploymentRecord.display_order,
            EmploymentRecord.organisation,
            EmploymentRecord.id,
        )
    ).all()
    competencies = db.scalars(
        select(CompetencyRecord).order_by(
            CompetencyRecord.display_order,
            CompetencyRecord.name_en,
            CompetencyRecord.id,
        )
    ).all()
    projects = db.scalars(
        select(ProjectRecord).order_by(
            ProjectRecord.display_order,
            ProjectRecord.title_en,
            ProjectRecord.id,
        )
    ).all()

    items = [
        _content_readiness_item(
            record.id,
            "education",
            record.title,
            record.publication_status,
            [],
            record.source_document_reference,
        )
        for record in education
    ]
    items.extend(
        _content_readiness_item(
            record.id,
            "employment",
            record.title or record.organisation or "Untitled employment",
            record.publication_status,
            _missing_fields(
                {
                    "responsibilities_da": record.responsibilities_da,
                    "responsibilities_en": record.responsibilities_en,
                    "achievements_da": record.achievements_da,
                    "achievements_en": record.achievements_en,
                }
            ),
            record.source_document_reference,
        )
        for record in employment
    )
    items.extend(
        _content_readiness_item(
            record.id,
            "competency",
            record.name_en,
            record.publication_status,
            _missing_fields(
                {
                    "name_da": record.name_da,
                    "name_en": record.name_en,
                    "description_da": record.description_da,
                    "description_en": record.description_en,
                }
            ),
            None,
        )
        for record in competencies
    )
    items.extend(
        _content_readiness_item(
            record.id,
            "project",
            record.title_en,
            record.publication_status,
            _missing_fields(
                {
                    "title_da": record.title_da,
                    "title_en": record.title_en,
                    "summary_da": record.summary_da,
                    "summary_en": record.summary_en,
                    "problem_da": record.problem_da,
                    "problem_en": record.problem_en,
                    "solution_da": record.solution_da,
                    "solution_en": record.solution_en,
                    "outcomes_da": record.outcomes_da,
                    "outcomes_en": record.outcomes_en,
                    "architecture_da": record.architecture_da,
                    "architecture_en": record.architecture_en,
                    "challenges_da": record.challenges_da,
                    "challenges_en": record.challenges_en,
                    "lessons_learned_da": record.lessons_learned_da,
                    "lessons_learned_en": record.lessons_learned_en,
                }
            ),
            None,
        )
        for record in projects
    )
    return ContentReadinessResponse(items=items)


@admin_router.get(
    "/preview/{record_type}/{record_id}",
    response_model=AdminPreviewResponse,
)
def preview_admin_record(
    record_type: PreviewRecordType,
    record_id: UUID,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminPreviewResponse:
    """Return one authenticated record using its public response shape."""
    content: (
        EducationResponse
        | EmploymentResponse
        | CompetencyResponse
        | ProjectResponse
    )
    if record_type == "education":
        education_record = db.get(EducationRecord, record_id)
        if education_record is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Record not found",
            )
        content = EducationResponse(
            id=education_record.id,
            title=education_record.title,
            description_da=education_record.description_da,
            description_en=education_record.description_en,
            category=education_record.category,
            group_label=education_record.group_label,
            date=ResumeDate(
                value=education_record.date_value,
                precision=education_record.date_precision,
            ),
            period_start=education_record.period_start,
            period_end=education_record.period_end,
            display_order=education_record.display_order,
        )
    elif record_type == "employment":
        employment_record = db.get(EmploymentRecord, record_id)
        if employment_record is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Record not found",
            )
        content = EmploymentResponse(
            id=employment_record.id,
            title=employment_record.title,
            organisation=employment_record.organisation,
            responsibilities_da=employment_record.responsibilities_da,
            responsibilities_en=employment_record.responsibilities_en,
            achievements_da=employment_record.achievements_da,
            achievements_en=employment_record.achievements_en,
            start_date=ResumeDate(
                value=employment_record.start_date,
                precision=employment_record.start_date_precision,
            ),
            end_date=ResumeDate(
                value=employment_record.end_date,
                precision=employment_record.end_date_precision,
            ),
            display_order=employment_record.display_order,
        )
    elif record_type == "competency":
        competency_record = db.get(CompetencyRecord, record_id)
        if competency_record is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Record not found",
            )
        content = _public_competency_response(competency_record, db)
    else:
        project_record = db.get(ProjectRecord, record_id)
        if project_record is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Record not found",
            )
        content = _project_response(project_record)

    return AdminPreviewResponse(
        id=record_id,
        record_type=record_type,
        content=content.model_dump(mode="json"),
    )


@admin_router.post(
    "/projects",
    response_model=AdminProjectResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_admin_project(
    content: AdminProjectInput,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminProjectResponse:
    """Create a project case study for an authenticated administrator."""
    if db.scalar(select(ProjectRecord.id).where(ProjectRecord.slug == content.slug)):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Project slug already exists",
        )
    record = ProjectRecord(id=uuid4(), **content.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return _admin_project_response(record)


@admin_router.put(
    "/projects/{record_id}",
    response_model=AdminProjectResponse,
)
def update_admin_project(
    record_id: UUID,
    content: AdminProjectInput,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> AdminProjectResponse:
    """Update a project case study for an authenticated administrator."""
    record = db.get(ProjectRecord, record_id)
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )
    duplicate = db.scalar(
        select(ProjectRecord.id).where(
            ProjectRecord.slug == content.slug,
            ProjectRecord.id != record_id,
        )
    )
    if duplicate:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Project slug already exists",
        )
    for field, value in content.model_dump().items():
        setattr(record, field, value)
    db.commit()
    db.refresh(record)
    return _admin_project_response(record)


@admin_router.delete("/projects/{record_id}")
def delete_admin_project(
    record_id: UUID,
    db: Session = Depends(get_db),
    _: AdminSession = Depends(require_admin),
) -> dict[str, str]:
    """Delete a project case study for an authenticated administrator."""
    record = db.get(ProjectRecord, record_id)
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )
    db.delete(record)
    db.commit()
    return {"status": "deleted"}
