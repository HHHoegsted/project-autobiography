"""Tests for the explicit, allowlisted local publication command."""

import pytest
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.models import Base
from app.models.content import EducationRecord, EmploymentRecord
from scripts import publish_content, seed_content


def _session_factory() -> sessionmaker:
    """Create an isolated database containing the normal draft seed."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    factory = sessionmaker(bind=engine)
    original = seed_content.SessionLocal
    seed_content.SessionLocal = factory
    seed_content.seed()
    seed_content.SessionLocal = original
    return factory


def test_publish_changes_only_approved_records(monkeypatch: pytest.MonkeyPatch) -> None:
    """Publication changes the allowlisted records and no private fields."""
    factory = _session_factory()
    monkeypatch.setattr(publish_content, "SessionLocal", factory)

    assert publish_content.publish() == 13
    with Session(factory.kw["bind"]) as session:
        education = session.scalars(select(EducationRecord)).all()
        employment = session.scalars(select(EmploymentRecord)).all()

    assert {record.publication_status for record in education} == {"PUBLISHED"}
    assert {record.publication_status for record in employment} == {"PUBLISHED"}
    assert all(record.source_document_reference for record in employment)


def test_publish_is_idempotent_when_all_approved_records_are_published(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """A repeat publication succeeds without changing records."""
    factory = _session_factory()
    monkeypatch.setattr(publish_content, "SessionLocal", factory)

    assert publish_content.publish() == 13
    assert publish_content.publish() == 0


def test_publish_rejects_mixed_approved_status(monkeypatch: pytest.MonkeyPatch) -> None:
    """A partial publication fails rather than silently completing it."""
    factory = _session_factory()
    monkeypatch.setattr(publish_content, "SessionLocal", factory)
    with factory.begin() as session:
        record = session.get(
            EducationRecord, publish_content.APPROVED_EDUCATION_IDS[0]
        )
        assert record is not None
        record.publication_status = "PUBLISHED"

    with pytest.raises(RuntimeError, match="mixed publication status"):
        publish_content.publish()
