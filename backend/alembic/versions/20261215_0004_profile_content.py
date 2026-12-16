"""Create publication-controlled profile and contact content.

Revision ID: 20261215_0004
Revises: 20261215_0003
"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

revision: str = "20261215_0004"
down_revision: str | None = "20261215_0003"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Create empty profile content tables with publication guards."""
    op.create_table(
        "profile_content",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("display_name", sa.String(length=255), nullable=True),
        sa.Column("professional_title", sa.String(length=255), nullable=True),
        sa.Column("summary_da", sa.Text(), nullable=True),
        sa.Column("summary_en", sa.Text(), nullable=True),
        sa.Column("about_da", sa.Text(), nullable=True),
        sa.Column("about_en", sa.Text(), nullable=True),
        sa.Column("email", sa.String(length=320), nullable=True),
        sa.Column("location", sa.String(length=255), nullable=True),
        sa.Column(
            "publication_status",
            sa.String(length=16),
            nullable=False,
            server_default="DRAFT",
        ),
        sa.CheckConstraint("id = 1", name="ck_profile_content_singleton"),
        sa.CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_profile_content_publication_status",
        ),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_table(
        "profile_links",
        sa.Column("id", sa.UUID(), nullable=False),
        sa.Column("label", sa.String(length=255), nullable=False),
        sa.Column("url", sa.String(length=2048), nullable=False),
        sa.Column("display_order", sa.Integer(), nullable=False, server_default="0"),
        sa.Column(
            "publication_status",
            sa.String(length=16),
            nullable=False,
            server_default="DRAFT",
        ),
        sa.CheckConstraint(
            "publication_status IN ('DRAFT', 'PUBLISHED')",
            name="ck_profile_link_publication_status",
        ),
        sa.CheckConstraint(
            "display_order >= 0",
            name="ck_profile_link_display_order_non_negative",
        ),
        sa.PrimaryKeyConstraint("id"),
    )


def downgrade() -> None:
    """Remove profile and contact content tables."""
    op.drop_table("profile_links")
    op.drop_table("profile_content")
