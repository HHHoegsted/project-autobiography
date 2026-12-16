"""Add optional education grouping labels.

Revision ID: 20261215_0005
Revises: 20261215_0004
"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

revision: str = "20261215_0005"
down_revision: str | None = "20261215_0004"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Add an optional public label for grouping related education records."""
    op.add_column(
        "education_records",
        sa.Column("group_label", sa.String(length=255), nullable=True),
    )


def downgrade() -> None:
    """Remove education grouping labels."""
    op.drop_column("education_records", "group_label")
