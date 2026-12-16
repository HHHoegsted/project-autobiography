"""Backend configuration tests."""

from app.config import Settings


def test_database_url_safely_renders_special_credentials() -> None:
    """Credentials with URL-significant characters remain valid URL components."""
    settings = Settings(
        database_host="postgres",
        database_name="autobiography",
        database_user="runtime@user",
        database_password="p@ss:/#%",
    )

    assert (
        settings.database_url
        == "postgresql+psycopg://runtime%40user:p%40ss%3A%2F%23%25"
        "@postgres:5432/autobiography"
    )
