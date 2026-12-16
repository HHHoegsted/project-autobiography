"""Create competency and project evidence relationships.

Revision ID: 20261216_0009
Revises: 20261215_0008
"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

revision: str = "20261216_0009"
down_revision: str | None = "20261215_0008"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Create the competency-project evidence relationship table."""
    op.create_table(
        "competency_project",
        sa.Column("competency_id", sa.UUID(), nullable=False),
        sa.Column("project_id", sa.UUID(), nullable=False),
        sa.ForeignKeyConstraint(
            ["competency_id"], ["competency_records.id"], ondelete="CASCADE"
        ),
        sa.ForeignKeyConstraint(
            ["project_id"], ["project_records.id"], ondelete="CASCADE"
        ),
        sa.PrimaryKeyConstraint("competency_id", "project_id"),
    )


def downgrade() -> None:
    """Remove competency-project evidence relationships."""
    op.drop_table("competency_project")
