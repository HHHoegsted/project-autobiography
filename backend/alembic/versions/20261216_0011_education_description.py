"""Add optional education descriptions.

Revision ID: 20261216_0011
Revises: 20261216_0010
"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

revision: str = "20261216_0011"
down_revision: str | None = "20261216_0010"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Add an optional public description to education records."""
    op.add_column(
        "education_records",
        sa.Column("description", sa.Text(), nullable=True),
    )


def downgrade() -> None:
    """Remove education descriptions."""
    op.drop_column("education_records", "description")
