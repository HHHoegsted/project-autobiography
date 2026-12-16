"""Tests for repeatable, publication-safe content seeding."""

import pytest
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.models import Base
from app.models.content import EducationRecord, EmploymentRecord
from scripts import seed_content


def test_seed_refuses_to_modify_published_records(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """A stable published record makes the complete seed fail without changes."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    factory = sessionmaker(bind=engine)
    monkeypatch.setattr(seed_content, "SessionLocal", factory)

    seed_content.seed()
    with factory.begin() as session:
        record = session.scalar(
            select(EmploymentRecord).where(
                EmploymentRecord.id
                == seed_content.UUID(seed_content.EMPLOYMENT[0][0])
            )
        )
        assert record is not None
        record.publication_status = "PUBLISHED"
        record.title = "Stable published title"

    with pytest.raises(RuntimeError, match="already published"):
        seed_content.seed()

    with Session(engine) as session:
        record = session.get(
            EmploymentRecord, seed_content.UUID(seed_content.EMPLOYMENT[0][0])
        )
        assert record is not None
        assert record.publication_status == "PUBLISHED"
        assert record.title == "Stable published title"
        assert "Ansættelsesbrev.pdf p. 1" == record.source_document_reference
    engine.dispose()


def test_seed_creates_exactly_eleven_education_and_two_employment_drafts(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """A fresh seed creates the approved records as drafts only."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    factory = sessionmaker(bind=engine)
    monkeypatch.setattr(seed_content, "SessionLocal", factory)

    seed_content.seed()
    with Session(engine) as session:
        education = session.scalars(select(EducationRecord)).all()
        employment = session.scalars(select(EmploymentRecord)).all()

    assert len(education) == 11
    assert len(employment) == 2
    assert {record.publication_status for record in education} == {"DRAFT"}
    assert {record.publication_status for record in employment} == {"DRAFT"}
    assert all(record.title and record.title[0].isupper() for record in employment)
    laborant = next(record for record in education if record.title == "Laborant")
    assert laborant.category == "EDUCATION"
    assert {
        record.category
        for record in education
        if record.group_label == seed_content.ACADEMY_IT_GROUP
    } == {"MODULE"}
    assert {
        record.title
        for record in education
        if record.group_label == seed_content.ACADEMY_IT_GROUP
    } == {
        "Grundlæggende Programmering",
        "Databaser",
        "IT-Sikkerhed",
        "Videregående Programmering",
        "Systemudvikling",
        "Web-programmering, client-side",
        "IoT",
    }
    seed_content.seed()
    with Session(engine) as session:
        assert len(session.scalars(select(EducationRecord)).all()) == 11
        assert len(session.scalars(select(EmploymentRecord)).all()) == 2
    engine.dispose()
