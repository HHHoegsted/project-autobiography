"""Create project portfolio records.

Revision ID: 20261215_0008
Revises: 20261215_0007
"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

revision: str = "20261215_0008"
down_revision: str | None = "20261215_0007"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Create draftable bilingual project records."""
    op.create_table(
        "project_records",
        sa.Column("id", sa.UUID(), nullable=False),
        sa.Column("slug", sa.String(length=120), nullable=False),
        sa.Column("title_da", sa.String(length=255), nullable=False),
        sa.Column("title_en", sa.String(length=255), nullable=False),
        sa.Column("summary_da", sa.Text(), nullable=True),
        sa.Column("summary_en", sa.Text(), nullable=True),
        sa.Column("problem_da", sa.Text(), nullable=True),
        sa.Column("problem_en", sa.Text(), nullable=True),
        sa.Column("solution_da", sa.Text(), nullable=True),
        sa.Column("solution_en", sa.Text(), nullable=True),
        sa.Column("outcomes_da", sa.Text(), nullable=True),
        sa.Column("outcomes_en", sa.Text(), nullable=True),
        sa.Column("technologies", sa.Text(), nullable=True),
        sa.Column("repository_url", sa.String(length=500), nullable=True),
        sa.Column("display_order", sa.Integer(), nullable=False, server_default="0"),
        sa.Column(
            "publication_status",
            sa.String(length=16),
            nullable=False,
            server_default="DRAFT",
        ),
        sa.CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_project_publication_status",
        ),
        sa.CheckConstraint(
            "display_order >= 0",
            name="ck_project_display_order_non_negative",
        ),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("slug"),
    )


def downgrade() -> None:
    """Remove project portfolio records."""
    op.drop_table("project_records")
