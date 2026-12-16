"""Alembic migration environment."""

import os
from pathlib import Path
from urllib.parse import quote

from dotenv import load_dotenv
from sqlalchemy import engine_from_config, pool

from alembic import context

config = context.config
load_dotenv(Path(__file__).resolve().parents[2] / ".env")


def migration_database_url() -> str:
    """Build the migration URL from the documented environment settings."""
    explicit_url = os.getenv("MIGRATION_DATABASE_URL")
    if explicit_url:
        return explicit_url
    password = os.getenv("POSTGRES_PASSWORD")
    if password is None:
        raise RuntimeError(
            "POSTGRES_PASSWORD or MIGRATION_DATABASE_URL must be set for migrations."
        )
    username = quote(os.getenv("POSTGRES_USER", "autobiography_migrator"), safe="")
    password = quote(password, safe="")
    host = os.getenv("POSTGRES_HOST", "localhost")
    port = os.getenv("POSTGRES_PORT", "5432")
    database = quote(os.getenv("POSTGRES_DB", "autobiography"), safe="")
    return f"postgresql+psycopg://{username}:{password}@{host}:{port}/{database}"


config.set_main_option("sqlalchemy.url", migration_database_url().replace("%", "%%"))


def run_migrations_offline() -> None:
    """Run migrations without a database connection."""
    context.configure(
        url=config.get_main_option("sqlalchemy.url"),
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Run migrations using a configured database connection."""
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )
    with connectable.connect() as connection:
        context.configure(connection=connection)
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
