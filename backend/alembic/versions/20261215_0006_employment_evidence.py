"""Add bilingual employment responsibilities and achievements.

Revision ID: 20261215_0006
Revises: 20261215_0005
"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

revision: str = "20261215_0006"
down_revision: str | None = "20261215_0005"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Add optional bilingual employment evidence fields."""
    for column in (
        "responsibilities_da",
        "responsibilities_en",
        "achievements_da",
        "achievements_en",
    ):
        op.add_column(
            "employment_records",
            sa.Column(column, sa.Text(), nullable=True),
        )


def downgrade() -> None:
    """Remove bilingual employment evidence fields."""
    for column in (
        "achievements_en",
        "achievements_da",
        "responsibilities_en",
        "responsibilities_da",
    ):
        op.drop_column("employment_records", column)
