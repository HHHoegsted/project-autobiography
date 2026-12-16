"""Create competencies and evidence relationship tables.

Revision ID: 20261215_0007
Revises: 20261215_0006
"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

revision: str = "20261215_0007"
down_revision: str | None = "20261215_0006"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Create draftable competency records and evidence relationships."""
    op.create_table(
        "competency_records",
        sa.Column("id", sa.UUID(), nullable=False),
        sa.Column("slug", sa.String(length=120), nullable=False),
        sa.Column("name_da", sa.String(length=255), nullable=False),
        sa.Column("name_en", sa.String(length=255), nullable=False),
        sa.Column("description_da", sa.Text(), nullable=True),
        sa.Column("description_en", sa.Text(), nullable=True),
        sa.Column("category", sa.String(length=64), nullable=False),
        sa.Column("display_order", sa.Integer(), nullable=False, server_default="0"),
        sa.Column(
            "publication_status",
            sa.String(length=16),
            nullable=False,
            server_default="DRAFT",
        ),
        sa.CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_competency_publication_status",
        ),
        sa.CheckConstraint(
            "display_order >= 0",
            name="ck_competency_display_order_non_negative",
        ),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("slug"),
    )
    op.create_table(
        "competency_employment",
        sa.Column("competency_id", sa.UUID(), nullable=False),
        sa.Column("employment_id", sa.UUID(), nullable=False),
        sa.ForeignKeyConstraint(
            ["competency_id"], ["competency_records.id"], ondelete="CASCADE"
        ),
        sa.ForeignKeyConstraint(
            ["employment_id"], ["employment_records.id"], ondelete="CASCADE"
        ),
        sa.PrimaryKeyConstraint("competency_id", "employment_id"),
    )
    op.create_table(
        "competency_education",
        sa.Column("competency_id", sa.UUID(), nullable=False),
        sa.Column("education_id", sa.UUID(), nullable=False),
        sa.ForeignKeyConstraint(
            ["competency_id"], ["competency_records.id"], ondelete="CASCADE"
        ),
        sa.ForeignKeyConstraint(
            ["education_id"], ["education_records.id"], ondelete="CASCADE"
        ),
        sa.PrimaryKeyConstraint("competency_id", "education_id"),
    )


def downgrade() -> None:
    """Remove competency records and their evidence relationships."""
    op.drop_table("competency_education")
    op.drop_table("competency_employment")
    op.drop_table("competency_records")
