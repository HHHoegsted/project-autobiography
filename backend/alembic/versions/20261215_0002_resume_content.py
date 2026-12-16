"""Create draftable education and employment content tables.

Revision ID: 20261215_0002
Revises: 20261215_0001
"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

revision: str = "20261215_0002"
down_revision: str | None = "20261215_0001"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Create résumé content tables with publication and precision guards."""
    op.create_table(
        "education_records",
        sa.Column("id", sa.UUID(), nullable=False),
        sa.Column("title", sa.String(length=255), nullable=False),
        sa.Column("category", sa.String(length=64), nullable=False),
        sa.Column("date_value", sa.Date(), nullable=True),
        sa.Column("date_precision", sa.String(length=16), nullable=False),
        sa.Column("period_start", sa.Date(), nullable=True),
        sa.Column("period_end", sa.Date(), nullable=True),
        sa.Column("display_order", sa.Integer(), nullable=False),
        sa.Column("publication_status", sa.String(length=16), nullable=False),
        sa.Column("source_document_reference", sa.Text(), nullable=True),
        sa.CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_education_publication_status",
        ),
        sa.CheckConstraint(
            "date_precision IN ('DAY', 'MONTH', 'YEAR', 'UNKNOWN')",
            name="ck_education_date_precision",
        ),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_table(
        "employment_records",
        sa.Column("id", sa.UUID(), nullable=False),
        sa.Column("title", sa.String(length=255), nullable=True),
        sa.Column("organisation", sa.String(length=255), nullable=True),
        sa.Column("start_date", sa.Date(), nullable=True),
        sa.Column("start_date_precision", sa.String(length=16), nullable=False),
        sa.Column("end_date", sa.Date(), nullable=True),
        sa.Column("end_date_precision", sa.String(length=16), nullable=False),
        sa.Column("seniority_date", sa.Date(), nullable=True),
        sa.Column("probation_end_date", sa.Date(), nullable=True),
        sa.Column("display_order", sa.Integer(), nullable=False),
        sa.Column("publication_status", sa.String(length=16), nullable=False),
        sa.Column("source_document_reference", sa.Text(), nullable=True),
        sa.CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_employment_publication_status",
        ),
        sa.CheckConstraint(
            "start_date_precision IN ('DAY', 'MONTH', 'YEAR', 'UNKNOWN')",
            name="ck_employment_start_precision",
        ),
        sa.CheckConstraint(
            "end_date_precision IN ('DAY', 'MONTH', 'YEAR', 'UNKNOWN')",
            name="ck_employment_end_precision",
        ),
        sa.PrimaryKeyConstraint("id"),
    )


def downgrade() -> None:
    """Remove résumé content tables."""
    op.drop_table("employment_records")
    op.drop_table("education_records")
