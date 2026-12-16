"""Add deeper bilingual project case-study fields.

Revision ID: 20261216_0010
Revises: 20261216_0009
"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

revision: str = "20261216_0010"
down_revision: str | None = "20261216_0009"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Add optional architecture, challenges and lessons fields to projects."""
    op.add_column(
        "project_records",
        sa.Column("architecture_da", sa.Text(), nullable=True),
    )
    op.add_column(
        "project_records",
        sa.Column("architecture_en", sa.Text(), nullable=True),
    )
    op.add_column(
        "project_records",
        sa.Column("challenges_da", sa.Text(), nullable=True),
    )
    op.add_column(
        "project_records",
        sa.Column("challenges_en", sa.Text(), nullable=True),
    )
    op.add_column(
        "project_records",
        sa.Column("lessons_learned_da", sa.Text(), nullable=True),
    )
    op.add_column(
        "project_records",
        sa.Column("lessons_learned_en", sa.Text(), nullable=True),
    )


def downgrade() -> None:
    """Remove the optional deeper project case-study fields."""
    op.drop_column("project_records", "lessons_learned_en")
    op.drop_column("project_records", "lessons_learned_da")
    op.drop_column("project_records", "challenges_en")
    op.drop_column("project_records", "challenges_da")
    op.drop_column("project_records", "architecture_en")
    op.drop_column("project_records", "architecture_da")
