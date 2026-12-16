"""Split education descriptions into Danish and English translations.

Revision ID: 20261216_0012
Revises: 20261216_0011
"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

revision: str = "20261216_0012"
down_revision: str | None = "20261216_0011"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Split the existing optional description into bilingual fields."""
    op.add_column(
        "education_records",
        sa.Column("description_da", sa.Text(), nullable=True),
    )
    op.add_column(
        "education_records",
        sa.Column("description_en", sa.Text(), nullable=True),
    )
    op.execute(
        sa.text(
            "UPDATE education_records "
            "SET description_en = description "
            "WHERE description IS NOT NULL"
        )
    )
    op.drop_column("education_records", "description")


def downgrade() -> None:
    """Restore one optional description using the English value first."""
    op.add_column(
        "education_records",
        sa.Column("description", sa.Text(), nullable=True),
    )
    op.execute(
        sa.text(
            "UPDATE education_records "
            "SET description = COALESCE(description_en, description_da)"
        )
    )
    op.drop_column("education_records", "description_en")
    op.drop_column("education_records", "description_da")
