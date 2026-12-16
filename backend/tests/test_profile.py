"""Tests for publication-safe profile and administration endpoints."""

from collections.abc import Generator
from uuid import uuid4

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.auth import hash_password, verify_password
from app.config import Settings
from app.db import get_db
from app.main import app
from app.models import Base
from app.models.content import EducationRecord, EmploymentRecord, ProjectRecord
from app.models.profile import ProfileContent, ProfileLink


def test_admin_password_hash_is_compose_safe() -> None:
    """Generated hashes avoid Docker Compose variable interpolation syntax."""
    encoded = hash_password("correct horse")

    assert "$" not in encoded
    assert verify_password("correct horse", encoded)
    assert not verify_password("wrong horse", encoded)


def test_public_profile_excludes_drafts() -> None:
    """Only published profile fields and links are publicly visible."""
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
                ProfileContent(
                    id=1,
                    display_name="Published name",
                    email="public@example.test",
                    publication_status="PUBLISHED",
                ),
                ProfileLink(
                    id=uuid4(),
                    label="Published link",
                    url="https://example.test/public",
                    display_order=1,
                    publication_status="PUBLISHED",
                ),
                ProfileLink(
                    id=uuid4(),
                    label="Draft secret",
                    url="https://example.test/private",
                    display_order=0,
                    publication_status="DRAFT",
                ),
            ]
        )

    def database() -> Generator[Session]:
        with Session(engine) as session:
            yield session

    app.dependency_overrides[get_db] = database
    try:
        with TestClient(app) as client:
            response = client.get("/api/v1/resume/profile")
    finally:
        app.dependency_overrides.clear()
        engine.dispose()

    assert response.status_code == 200
    assert response.json()["profile"]["display_name"] == "Published name"
    assert [link["label"] for link in response.json()["links"]] == [
        "Published link"
    ]
    assert "Draft secret" not in response.text


def test_public_profile_is_empty_without_published_content() -> None:
    """An empty public profile does not disclose draft records."""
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
            response = client.get("/api/v1/resume/profile")
    finally:
        app.dependency_overrides.clear()
        engine.dispose()

    assert response.status_code == 200
    assert response.json() == {"profile": None, "links": []}


def test_admin_login_requires_configuration(client: TestClient) -> None:
    """Administration fails closed until credentials and signing are configured."""
    response = client.post(
        "/api/v1/admin/login",
        json={"username": "admin", "password": "not-configured"},
    )

    assert response.status_code == 503
    assert "not configured" in response.json()["detail"]


def test_configured_admin_can_read_and_update_content(
    monkeypatch,
) -> None:
    """A configured administrator can manage draft profile content."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)

    def database() -> Generator[Session]:
        with Session(engine) as session:
            yield session

    settings = Settings(
        admin_password_hash=hash_password("correct horse"),
        admin_session_secret="test-session-secret",
    )
    monkeypatch.setattr("app.config.get_settings", lambda: settings)
    monkeypatch.setattr("app.routers.profile.get_settings", lambda: settings)
    app.dependency_overrides[get_db] = database
    try:
        with Session(engine) as session:
            session.add(
                ProfileLink(
                    id=uuid4(),
                    label="Existing professional link",
                    url="https://example.test/existing",
                    display_order=1,
                    publication_status="DRAFT",
                )
            )
            session.commit()

        with TestClient(app) as client:
            login = client.post(
                "/api/v1/admin/login",
                json={"username": "admin", "password": "correct horse"},
            )
            assert login.status_code == 200

            empty = client.get("/api/v1/admin/content")
            assert empty.status_code == 200
            assert empty.json()["profile"]["publication_status"] == "DRAFT"
            assert empty.json()["links"][0]["label"] == "Existing professional link"

            updated = client.put(
                "/api/v1/admin/content",
                json={
                    "profile": {
                        "display_name": "Approved later",
                        "professional_title": None,
                        "summary_da": None,
                        "summary_en": None,
                        "about_da": None,
                        "about_en": None,
                        "email": None,
                        "location": None,
                        "publication_status": "DRAFT",
                    },
                    "links": [],
                },
            )
            assert updated.status_code == 200
            assert (
                updated.json()["profile"]["display_name"] == "Approved later"
            )
    finally:
        app.dependency_overrides.clear()
        engine.dispose()


def test_configured_admin_can_manage_employment(
    monkeypatch,
) -> None:
    """An authenticated administrator can validate and publish employment."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)

    def database() -> Generator[Session]:
        with Session(engine) as session:
            yield session

    settings = Settings(
        admin_password_hash=hash_password("correct horse"),
        admin_session_secret="test-session-secret",
    )
    monkeypatch.setattr("app.config.get_settings", lambda: settings)
    monkeypatch.setattr("app.routers.profile.get_settings", lambda: settings)
    app.dependency_overrides[get_db] = database
    try:
        with TestClient(app) as client:
            login = client.post(
                "/api/v1/admin/login",
                json={"username": "admin", "password": "correct horse"},
            )
            assert login.status_code == 200

            invalid = client.post(
                "/api/v1/admin/employment",
                json={"title": "lowercase role"},
            )
            assert invalid.status_code == 422
            assert "uppercase" in invalid.text

            created = client.post(
                "/api/v1/admin/employment",
                json={
                    "title": "Backend Developer",
                    "organisation": "Approved organisation",
                    "responsibilities_en": (
                        "Build reliable services\nSupport colleagues"
                    ),
                    "achievements_en": "Reduced manual work",
                    "start_date": "2024-01-15",
                    "start_date_precision": "DAY",
                    "display_order": 10,
                    "publication_status": "DRAFT",
                },
            )
            assert created.status_code == 201
            record_id = created.json()["id"]

            assert client.get("/api/v1/resume/employment").json() == {"items": []}

            published = client.put(
                f"/api/v1/admin/employment/{record_id}",
                json={
                    **created.json(),
                    "publication_status": "PUBLISHED",
                },
            )
            assert published.status_code == 200

            public = client.get("/api/v1/resume/employment")
            assert public.status_code == 200
            assert public.json()["items"][0]["title"] == "Backend Developer"
            assert public.json()["items"][0]["organisation"] == (
                "Approved organisation"
            )
            assert public.json()["items"][0]["responsibilities_en"] == (
                "Build reliable services\nSupport colleagues"
            )
            assert public.json()["items"][0]["achievements_en"] == (
                "Reduced manual work"
            )

            listed = client.get("/api/v1/admin/employment")
            assert listed.status_code == 200
            assert listed.json()["items"][0]["id"] == record_id

            deleted = client.delete(f"/api/v1/admin/employment/{record_id}")
            assert deleted.status_code == 200
            assert not client.get("/api/v1/admin/employment").json()["items"]
    finally:
        app.dependency_overrides.clear()
        engine.dispose()


def test_configured_admin_can_manage_education(
    monkeypatch,
) -> None:
    """An authenticated administrator can validate and publish education."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)

    def database() -> Generator[Session]:
        with Session(engine) as session:
            yield session

    settings = Settings(
        admin_password_hash=hash_password("correct horse"),
        admin_session_secret="test-session-secret",
    )
    monkeypatch.setattr("app.config.get_settings", lambda: settings)
    monkeypatch.setattr("app.routers.profile.get_settings", lambda: settings)
    app.dependency_overrides[get_db] = database
    try:
        with TestClient(app) as client:
            login = client.post(
                "/api/v1/admin/login",
                json={"username": "admin", "password": "correct horse"},
            )
            assert login.status_code == 200

            invalid_precision = client.post(
                "/api/v1/admin/education",
                json={
                    "title": "Databaser",
                    "description_en": "A published database module.",
                    "category": "MODULE",
                    "date_value": "2018-06-14",
                    "date_precision": "UNKNOWN",
                },
            )
            assert invalid_precision.status_code == 422
            assert "Date and precision must agree" in invalid_precision.text

            invalid_period = client.post(
                "/api/v1/admin/education",
                json={
                    "title": "Laborant",
                    "category": "EDUCATION",
                    "date_value": "2006-08-01",
                    "date_precision": "MONTH",
                    "period_start": "2006-05-31",
                    "period_end": "2006-02-01",
                },
            )
            assert invalid_period.status_code == 422
            assert "Period start must not be after period end" in invalid_period.text

            created = client.post(
                "/api/v1/admin/education",
                json={
                    "title": "Databaser",
                    "description_da": "Et offentliggjort databasemodul.",
                    "description_en": "A published database module.",
                    "category": "MODULE",
                    "group_label": "Akademiuddannelse i IT",
                    "date_value": "2018-06-14",
                    "date_precision": "DAY",
                    "display_order": 10,
                    "publication_status": "DRAFT",
                },
            )
            assert created.status_code == 201
            record_id = created.json()["id"]
            assert client.get("/api/v1/resume/education").json() == {"items": []}

            published = client.put(
                f"/api/v1/admin/education/{record_id}",
                json={
                    **created.json(),
                    "publication_status": "PUBLISHED",
                },
            )
            assert published.status_code == 200

            public = client.get("/api/v1/resume/education")
            assert public.status_code == 200
            assert public.json()["items"][0]["title"] == "Databaser"
            assert public.json()["items"][0]["category"] == "MODULE"
            assert public.json()["items"][0]["description_da"] == (
                "Et offentliggjort databasemodul."
            )
            assert public.json()["items"][0]["description_en"] == (
                "A published database module."
            )
            assert public.json()["items"][0]["group_label"] == (
                "Akademiuddannelse i IT"
            )

            listed = client.get("/api/v1/admin/education")
            assert listed.status_code == 200
            assert listed.json()["items"][0]["id"] == record_id

            deleted = client.delete(f"/api/v1/admin/education/{record_id}")
            assert deleted.status_code == 200
            assert not client.get("/api/v1/admin/education").json()["items"]
    finally:
        app.dependency_overrides.clear()
        engine.dispose()


def test_competency_publication_filters_related_evidence(
    monkeypatch,
) -> None:
    """Public competencies omit unpublished competency and evidence records."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)

    published_employment = EmploymentRecord(
        id=uuid4(),
        title="Published role",
        organisation="Published organisation",
        publication_status="PUBLISHED",
    )
    draft_employment = EmploymentRecord(
        id=uuid4(),
        title="Private role",
        organisation="Private organisation",
        publication_status="DRAFT",
    )
    published_education = EducationRecord(
        id=uuid4(),
        title="Published course",
        category="COURSE",
        publication_status="PUBLISHED",
    )
    draft_education = EducationRecord(
        id=uuid4(),
        title="Private course",
        category="COURSE",
        publication_status="DRAFT",
    )
    published_project = ProjectRecord(
        id=uuid4(),
        slug="published-project",
        title_da="Offentligt projekt",
        title_en="Published project",
        publication_status="PUBLISHED",
    )
    draft_project = ProjectRecord(
        id=uuid4(),
        slug="draft-project",
        title_da="Kladdeprojekt",
        title_en="Private project",
        publication_status="DRAFT",
    )
    published_employment_id = published_employment.id
    draft_employment_id = draft_employment.id
    published_education_id = published_education.id
    draft_education_id = draft_education.id
    published_project_id = published_project.id
    draft_project_id = draft_project.id

    def database() -> Generator[Session]:
        with Session(engine) as session:
            yield session

    settings = Settings(
        admin_password_hash=hash_password("correct horse"),
        admin_session_secret="test-session-secret",
    )
    monkeypatch.setattr("app.config.get_settings", lambda: settings)
    monkeypatch.setattr("app.routers.profile.get_settings", lambda: settings)
    app.dependency_overrides[get_db] = database
    try:
        with Session(engine) as session:
            session.add_all(
                [
                    published_employment,
                    draft_employment,
                    published_education,
                    draft_education,
                    published_project,
                    draft_project,
                ]
            )
            session.commit()

        with TestClient(app) as client:
            login = client.post(
                "/api/v1/admin/login",
                json={"username": "admin", "password": "correct horse"},
            )
            assert login.status_code == 200

            created = client.post(
                "/api/v1/admin/competencies",
                json={
                    "slug": "automation",
                    "name_da": "Automatisering",
                    "name_en": "Automation",
                    "description_en": "Reliable automation",
                    "category": "Technical",
                    "publication_status": "PUBLISHED",
                    "employment_ids": [
                        str(published_employment_id),
                        str(draft_employment_id),
                    ],
                    "education_ids": [
                        str(published_education_id),
                        str(draft_education_id),
                    ],
                    "project_ids": [
                        str(published_project_id),
                        str(draft_project_id),
                    ],
                },
            )
            assert created.status_code == 201

            public = client.get("/api/v1/resume/competencies")
            assert public.status_code == 200
            payload = public.json()["items"][0]
            assert payload["name_en"] == "Automation"
            assert [item["title"] for item in payload["employment_evidence"]] == [
                "Published role"
            ]
            assert [item["title"] for item in payload["education_evidence"]] == [
                "Published course"
            ]
            assert payload["project_evidence"] == [
                {
                    "id": str(published_project_id),
                    "slug": "published-project",
                    "title": "Published project",
                }
            ]
            assert "Private role" not in public.text
            assert "Private course" not in public.text
            assert "Private project" not in public.text

            draft = client.post(
                "/api/v1/admin/competencies",
                json={
                    "slug": "draft-automation",
                    "name_da": "Kladde",
                    "name_en": "Draft automation",
                    "category": "Technical",
                },
            )
            assert draft.status_code == 201
            assert client.get("/api/v1/resume/competencies").json()["items"] == [
                payload
            ]
    finally:
        app.dependency_overrides.clear()
        engine.dispose()


def test_configured_admin_can_manage_published_projects(monkeypatch) -> None:
    """Project drafts stay private until an administrator publishes them."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)

    def database() -> Generator[Session]:
        with Session(engine) as session:
            yield session

    settings = Settings(
        admin_password_hash=hash_password("correct horse"),
        admin_session_secret="test-session-secret",
    )
    monkeypatch.setattr("app.config.get_settings", lambda: settings)
    monkeypatch.setattr("app.routers.profile.get_settings", lambda: settings)
    app.dependency_overrides[get_db] = database
    try:
        with TestClient(app) as client:
            login = client.post(
                "/api/v1/admin/login",
                json={"username": "admin", "password": "correct horse"},
            )
            assert login.status_code == 200

            created = client.post(
                "/api/v1/admin/projects",
                json={
                    "slug": "project-autobiography",
                    "title_da": "Projekt Autobiografi",
                    "title_en": "Project Autobiography",
                    "summary_en": "A data-driven professional portfolio.",
                    "problem_en": "Professional evidence was fragmented.",
                    "solution_en": "A centralised published content model.",
                    "outcomes_en": "A maintainable public portfolio.",
                    "architecture_en": "A shared publication-controlled API.",
                    "challenges_en": "Keeping draft evidence private.",
                    "lessons_learned_en": "Publication rules belong in the backend.",
                    "technologies": "FastAPI, React, PostgreSQL",
                    "repository_url": "https://github.com/example/project",
                },
            )
            assert created.status_code == 201
            project_id = created.json()["id"]
            assert client.get("/api/v1/resume/projects").json() == {"items": []}
            preview = client.get(
                f"/api/v1/admin/preview/project/{project_id}"
            )
            assert preview.status_code == 200
            assert (
                preview.json()["content"]["title_en"] == "Project Autobiography"
            )

            published = client.put(
                f"/api/v1/admin/projects/{project_id}",
                json={**created.json(), "publication_status": "PUBLISHED"},
            )
            assert published.status_code == 200

            public = client.get("/api/v1/resume/projects")
            assert public.status_code == 200
            assert public.json()["items"][0]["slug"] == "project-autobiography"
            detail = client.get(
                "/api/v1/resume/projects/project-autobiography"
            )
            assert detail.status_code == 200
            assert detail.json()["title_en"] == "Project Autobiography"
            assert (
                detail.json()["architecture_en"]
                == "A shared publication-controlled API."
            )
            assert detail.json()["challenges_en"] == "Keeping draft evidence private."
            assert (
                detail.json()["lessons_learned_en"]
                == "Publication rules belong in the backend."
            )

            readiness = client.get("/api/v1/admin/content-readiness")
            assert readiness.status_code == 200
            project_readiness = next(
                item
                for item in readiness.json()["items"]
                if item["id"] == project_id
            )
            assert project_readiness["record_type"] == "project"
            assert project_readiness["publication_status"] == "PUBLISHED"
            assert "summary_da" in project_readiness["missing_fields"]
            assert project_readiness["source_document_reference"] is None
            assert (
                project_readiness["preview_path"]
                == f"/admin/preview/project/{project_id}"
            )

            listed = client.get("/api/v1/admin/projects")
            assert listed.status_code == 200
            assert listed.json()["items"][0]["id"] == project_id

            deleted = client.delete(f"/api/v1/admin/projects/{project_id}")
            assert deleted.status_code == 200
            assert client.get("/api/v1/resume/projects").json() == {"items": []}
    finally:
        app.dependency_overrides.clear()
        engine.dispose()
