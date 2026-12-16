"""Health endpoint tests."""

from collections.abc import Generator

from fastapi.testclient import TestClient
from sqlalchemy.exc import OperationalError

from app.db import get_db
from app.main import app


def test_health_reports_connected_database(client: TestClient) -> None:
    """The health endpoint reports the successful dependency check."""
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy", "database": "connected"}


def test_health_reports_database_failure(client: TestClient) -> None:
    """A live database failure is exposed as an unavailable dependency."""

    def failing_db() -> Generator[object]:
        class FailingSession:
            def execute(self, statement: object) -> object:
                raise OperationalError("SELECT 1", {}, RuntimeError("offline"))

        yield FailingSession()

    app.dependency_overrides[get_db] = failing_db
    response = client.get("/api/v1/health")
    app.dependency_overrides.clear()

    assert response.status_code == 503
    assert response.json() == {"detail": "Database connection is unavailable."}
