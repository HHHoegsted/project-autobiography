"""Application configuration loaded from environment variables."""

from functools import lru_cache

from pydantic import AliasChoices, Field
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy.engine import URL


class Settings(BaseSettings):
    """Runtime settings for the backend."""

    database_host: str = Field(
        default="localhost",
        validation_alias=AliasChoices("DATABASE_HOST", "POSTGRES_HOST"),
    )
    database_port: int = Field(
        default=5432,
        validation_alias=AliasChoices("DATABASE_PORT", "POSTGRES_PORT"),
    )
    database_name: str = Field(
        default="autobiography",
        validation_alias=AliasChoices("DATABASE_NAME", "POSTGRES_DB"),
    )
    database_user: str = Field(
        default="autobiography_runtime",
        validation_alias=AliasChoices("DATABASE_USER", "RUNTIME_DB_USER"),
    )
    database_password: str = Field(
        default="runtime_password",
        validation_alias=AliasChoices(
            "DATABASE_PASSWORD",
            "RUNTIME_DB_PASSWORD",
        ),
    )
    cors_origins: str = "http://localhost:5173"
    admin_username: str = "admin"
    admin_password_hash: str = ""
    admin_session_secret: str = ""
    admin_session_ttl_seconds: int = 3600
    admin_session_secure: bool = False

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def database_url(self) -> str:
        """Return a safely rendered SQLAlchemy PostgreSQL URL."""
        return URL.create(
            "postgresql+psycopg",
            username=self.database_user,
            password=self.database_password,
            host=self.database_host,
            port=self.database_port,
            database=self.database_name,
        ).render_as_string(hide_password=False)

    @property
    def cors_origin_list(self) -> list[str]:
        """Return configured CORS origins."""
        return [
            origin.strip() for origin in self.cors_origins.split(",") if origin.strip()
        ]


@lru_cache
def get_settings() -> Settings:
    """Return cached application settings."""
    return Settings()
