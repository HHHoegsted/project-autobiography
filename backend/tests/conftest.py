"""Shared backend test fixtures."""

from collections.abc import Generator

import pytest
from fastapi.testclient import TestClient

from app.db import get_db
from app.main import app


@pytest.fixture
def client() -> Generator[TestClient]:
    """Return a test client with a fake database dependency."""

    def fake_db() -> Generator[object]:
        class FakeSession:
            def execute(self, statement: object) -> object:
                return statement

        yield FakeSession()

    app.dependency_overrides[get_db] = fake_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()
