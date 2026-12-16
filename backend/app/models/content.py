"""Database models for education and employment résumé records."""

import uuid
from datetime import date

from sqlalchemy import (
    CheckConstraint,
    Column,
    Date,
    ForeignKey,
    Integer,
    String,
    Table,
    Text,
    Uuid,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.models.base import Base


class CompetencyRecord(Base):
    """A bilingual professional competency with publication controls."""

    __tablename__ = "competency_records"
    __table_args__ = (
        CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_competency_publication_status",
        ),
        CheckConstraint(
            "display_order >= 0",
            name="ck_competency_display_order_non_negative",
        ),
    )

    id: Mapped[uuid.UUID] = mapped_column(Uuid(as_uuid=True), primary_key=True)
    slug: Mapped[str] = mapped_column(String(120), nullable=False, unique=True)
    name_da: Mapped[str] = mapped_column(String(255), nullable=False)
    name_en: Mapped[str] = mapped_column(String(255), nullable=False)
    description_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    description_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    category: Mapped[str] = mapped_column(String(64), nullable=False)
    display_order: Mapped[int] = mapped_column(
        Integer, nullable=False, default=0, server_default="0"
    )
    publication_status: Mapped[str] = mapped_column(
        String(16), nullable=False, default="DRAFT", server_default="DRAFT"
    )


class ProjectRecord(Base):
    """A bilingual project case study with publication controls."""

    __tablename__ = "project_records"
    __table_args__ = (
        CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_project_publication_status",
        ),
        CheckConstraint(
            "display_order >= 0",
            name="ck_project_display_order_non_negative",
        ),
    )

    id: Mapped[uuid.UUID] = mapped_column(Uuid(as_uuid=True), primary_key=True)
    slug: Mapped[str] = mapped_column(String(120), nullable=False, unique=True)
    title_da: Mapped[str] = mapped_column(String(255), nullable=False)
    title_en: Mapped[str] = mapped_column(String(255), nullable=False)
    summary_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    summary_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    problem_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    problem_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    solution_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    solution_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    outcomes_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    outcomes_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    architecture_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    architecture_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    challenges_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    challenges_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    lessons_learned_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    lessons_learned_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    technologies: Mapped[str | None] = mapped_column(Text, nullable=True)
    repository_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    display_order: Mapped[int] = mapped_column(
        Integer, nullable=False, default=0, server_default="0"
    )
    publication_status: Mapped[str] = mapped_column(
        String(16), nullable=False, default="DRAFT", server_default="DRAFT"
    )


class EducationRecord(Base):
    """A résumé education, module, or standalone course record."""

    __tablename__ = "education_records"
    __table_args__ = (
        CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_education_publication_status",
        ),
        CheckConstraint(
            "date_precision IN ('DAY', 'MONTH', 'YEAR', 'UNKNOWN')",
            name="ck_education_date_precision",
        ),
        CheckConstraint(
            "display_order >= 0",
            name="ck_education_display_order_non_negative",
        ),
        CheckConstraint(
            "(date_precision = 'UNKNOWN' AND date_value IS NULL) OR "
            "(date_precision <> 'UNKNOWN' AND date_value IS NOT NULL)",
            name="ck_education_date_precision_value",
        ),
        CheckConstraint(
            "period_start IS NULL OR period_end IS NULL OR period_start <= period_end",
            name="ck_education_period_order",
        ),
    )

    id: Mapped[uuid.UUID] = mapped_column(Uuid(as_uuid=True), primary_key=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    description_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    category: Mapped[str] = mapped_column(String(64), nullable=False)
    group_label: Mapped[str | None] = mapped_column(String(255), nullable=True)
    date_value: Mapped[date | None] = mapped_column(Date, nullable=True)
    date_precision: Mapped[str] = mapped_column(
        String(16), nullable=False, default="UNKNOWN", server_default="UNKNOWN"
    )
    period_start: Mapped[date | None] = mapped_column(Date, nullable=True)
    period_end: Mapped[date | None] = mapped_column(Date, nullable=True)
    display_order: Mapped[int] = mapped_column(
        Integer, nullable=False, default=0, server_default="0"
    )
    publication_status: Mapped[str] = mapped_column(
        String(16), nullable=False, default="DRAFT", server_default="DRAFT"
    )
    source_document_reference: Mapped[str | None] = mapped_column(Text, nullable=True)


competency_employment = Table(
    "competency_employment",
    Base.metadata,
    Column(
        "competency_id",
        Uuid(as_uuid=True),
        ForeignKey("competency_records.id", ondelete="CASCADE"),
        primary_key=True,
    ),
    Column(
        "employment_id",
        Uuid(as_uuid=True),
        ForeignKey("employment_records.id", ondelete="CASCADE"),
        primary_key=True,
    ),
)

competency_education = Table(
    "competency_education",
    Base.metadata,
    Column(
        "competency_id",
        Uuid(as_uuid=True),
        ForeignKey("competency_records.id", ondelete="CASCADE"),
        primary_key=True,
    ),
    Column(
        "education_id",
        Uuid(as_uuid=True),
        ForeignKey("education_records.id", ondelete="CASCADE"),
        primary_key=True,
    ),
)

competency_project = Table(
    "competency_project",
    Base.metadata,
    Column(
        "competency_id",
        Uuid(as_uuid=True),
        ForeignKey("competency_records.id", ondelete="CASCADE"),
        primary_key=True,
    ),
    Column(
        "project_id",
        Uuid(as_uuid=True),
        ForeignKey("project_records.id", ondelete="CASCADE"),
        primary_key=True,
    ),
)


class EmploymentRecord(Base):
    """A résumé employment record with explicit date precision."""

    __tablename__ = "employment_records"
    __table_args__ = (
        CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_employment_publication_status",
        ),
        CheckConstraint(
            "start_date_precision IN ('DAY', 'MONTH', 'YEAR', 'UNKNOWN')",
            name="ck_employment_start_precision",
        ),
        CheckConstraint(
            "end_date_precision IN ('DAY', 'MONTH', 'YEAR', 'UNKNOWN')",
            name="ck_employment_end_precision",
        ),
        CheckConstraint(
            "display_order >= 0",
            name="ck_employment_display_order_non_negative",
        ),
        CheckConstraint(
            "(start_date_precision = 'UNKNOWN' AND start_date IS NULL) OR "
            "(start_date_precision <> 'UNKNOWN' AND start_date IS NOT NULL)",
            name="ck_employment_start_precision_value",
        ),
        CheckConstraint(
            "(end_date_precision = 'UNKNOWN' AND end_date IS NULL) OR "
            "(end_date_precision <> 'UNKNOWN' AND end_date IS NOT NULL)",
            name="ck_employment_end_precision_value",
        ),
        CheckConstraint(
            "start_date IS NULL OR end_date IS NULL OR start_date <= end_date",
            name="ck_employment_date_order",
        ),
        CheckConstraint(
            "start_date IS NULL OR probation_end_date IS NULL OR "
            "start_date <= probation_end_date",
            name="ck_employment_probation_order",
        ),
    )

    id: Mapped[uuid.UUID] = mapped_column(Uuid(as_uuid=True), primary_key=True)
    title: Mapped[str | None] = mapped_column(String(255), nullable=True)
    organisation: Mapped[str | None] = mapped_column(String(255), nullable=True)
    start_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    start_date_precision: Mapped[str] = mapped_column(
        String(16), nullable=False, default="UNKNOWN", server_default="UNKNOWN"
    )
    end_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    end_date_precision: Mapped[str] = mapped_column(
        String(16), nullable=False, default="UNKNOWN", server_default="UNKNOWN"
    )
    seniority_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    probation_end_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    responsibilities_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    responsibilities_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    achievements_da: Mapped[str | None] = mapped_column(Text, nullable=True)
    achievements_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    display_order: Mapped[int] = mapped_column(
        Integer, nullable=False, default=0, server_default="0"
    )
    publication_status: Mapped[str] = mapped_column(
        String(16), nullable=False, default="DRAFT", server_default="DRAFT"
    )
    source_document_reference: Mapped[str | None] = mapped_column(Text, nullable=True)
