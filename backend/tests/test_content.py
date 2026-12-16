"""Tests for publication-safe résumé content endpoints."""

from collections.abc import Generator
from datetime import date
from uuid import uuid4

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.db import get_db
from app.main import app
from app.models import Base
from app.models.content import EducationRecord, EmploymentRecord


def test_public_content_filters_drafts_and_preserves_order() -> None:
    """Only published records are returned in stable display order."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    sessions = sessionmaker(bind=engine)
    with sessions.begin() as session:
        session.add_all(
            [
                EducationRecord(
                    id=uuid4(),
                    title="Published later",
                    description_en="Published course description",
                    category="COURSE",
                    group_label=None,
                    date_value=date(2018, 1, 15),
                    date_precision="DAY",
                    display_order=10,
                    publication_status="PUBLISHED",
                ),
                EducationRecord(
                    id=uuid4(),
                    title="Draft secret",
                    category="COURSE",
                    group_label="Private group",
                    date_value=date(2019, 1, 1),
                    date_precision="DAY",
                    display_order=1,
                    publication_status="DRAFT",
                ),
                EducationRecord(
                    id=uuid4(),
                    title="Published first",
                    category="COURSE",
                    group_label="Public group",
                    date_value=date(2016, 5, 1),
                    date_precision="MONTH",
                    display_order=20,
                    publication_status="PUBLISHED",
                ),
            ]
        )

    def database() -> Generator[Session]:
        with Session(engine) as session:
            yield session

    app.dependency_overrides[get_db] = database
    try:
        with TestClient(app) as client:
            response = client.get("/api/v1/resume/education")
    finally:
        app.dependency_overrides.clear()
        engine.dispose()

    assert response.status_code == 200
    body = response.json()
    assert [item["title"] for item in body["items"]] == [
        "Published first",
        "Published later",
    ]
    assert body["items"][0]["date"] == {
        "value": "2016-05-01",
        "precision": "MONTH",
    }
    assert body["items"][0]["description_da"] is None
    assert body["items"][0]["description_en"] is None
    assert body["items"][1]["description_en"] == "Published course description"
    assert "Draft secret" not in response.text


def test_public_employment_has_empty_state_without_published_records() -> None:
    """An empty public collection is represented without draft leakage."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)

    def database() -> Generator[Session]:
        with Session(engine) as session:
            yield session

    app.dependency_overrides[get_db] = database
    try:
        with TestClient(app) as client:
            response = client.get("/api/v1/resume/employment")
    finally:
        app.dependency_overrides.clear()
        engine.dispose()

    assert response.status_code == 200
    assert response.json() == {"items": []}


def test_public_employment_filters_drafts_and_omits_private_dates() -> None:
    """Published employment is ordered while private contract dates stay internal."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    sessions = sessionmaker(bind=engine)
    with sessions.begin() as session:
        session.add_all(
            [
                EmploymentRecord(
                    id=uuid4(),
                    title="Later",
                    organisation="Public organisation",
                    start_date=date(2021, 8, 2),
                    start_date_precision="DAY",
                    seniority_date=date(2021, 8, 2),
                    probation_end_date=date(2021, 10, 31),
                    display_order=10,
                    publication_status="PUBLISHED",
                ),
                EmploymentRecord(
                    id=uuid4(),
                    title="Draft secret role",
                    organisation="Private organisation",
                    start_date=date(2020, 1, 1),
                    start_date_precision="DAY",
                    display_order=1,
                    publication_status="DRAFT",
                ),
                EmploymentRecord(
                    id=uuid4(),
                    title="First",
                    organisation="First organisation",
                    start_date=date(2013, 10, 21),
                    start_date_precision="DAY",
                    display_order=20,
                    publication_status="PUBLISHED",
                ),
            ]
        )

    def database() -> Generator[Session]:
        with Session(engine) as session:
            yield session

    app.dependency_overrides[get_db] = database
    try:
        with TestClient(app) as client:
            response = client.get("/api/v1/resume/employment")
    finally:
        app.dependency_overrides.clear()
        engine.dispose()

    assert response.status_code == 200
    body = response.json()
    assert [item["title"] for item in body["items"]] == ["First", "Later"]
    assert "seniority_date" not in response.text
    assert "probation_end_date" not in response.text
    assert "Draft secret role" not in response.text


def test_content_constraints_reject_inconsistent_date_precision() -> None:
    """Date precision must agree with whether a date value is present."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    with pytest.raises(IntegrityError):
        with Session(engine) as session:
            session.add(
                EducationRecord(
                    id=uuid4(),
                    title="Invalid",
                    category="COURSE",
                    date_value=date(2020, 1, 1),
                    date_precision="UNKNOWN",
                )
            )
            session.commit()
    engine.dispose()
