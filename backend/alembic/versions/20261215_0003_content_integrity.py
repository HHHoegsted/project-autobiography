"""Add publication defaults and content integrity constraints.

Revision ID: 20261215_0003
Revises: 20261215_0002
"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

revision: str = "20261215_0003"
down_revision: str | None = "20261215_0002"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Apply safe defaults and constraints to résumé content."""
    for table, columns in (
        (
            "education_records",
            (
                ("date_precision", "UNKNOWN"),
                ("display_order", "0"),
                ("publication_status", "DRAFT"),
            ),
        ),
        (
            "employment_records",
            (
                ("start_date_precision", "UNKNOWN"),
                ("end_date_precision", "UNKNOWN"),
                ("display_order", "0"),
                ("publication_status", "DRAFT"),
            ),
        ),
    ):
        for column, default in columns:
            op.alter_column(
                table,
                column,
                server_default=sa.text(f"'{default}'" if default != "0" else "0"),
            )

    checks = (
        (
            "education_records",
            "ck_education_display_order_non_negative",
            "display_order >= 0",
        ),
        (
            "education_records",
            "ck_education_date_precision_value",
            "(date_precision = 'UNKNOWN' AND date_value IS NULL) OR "
            "(date_precision <> 'UNKNOWN' AND date_value IS NOT NULL)",
        ),
        (
            "education_records",
            "ck_education_period_order",
            "period_start IS NULL OR period_end IS NULL OR period_start <= period_end",
        ),
        (
            "employment_records",
            "ck_employment_display_order_non_negative",
            "display_order >= 0",
        ),
        (
            "employment_records",
            "ck_employment_start_precision_value",
            "(start_date_precision = 'UNKNOWN' AND start_date IS NULL) OR "
            "(start_date_precision <> 'UNKNOWN' AND start_date IS NOT NULL)",
        ),
        (
            "employment_records",
            "ck_employment_end_precision_value",
            "(end_date_precision = 'UNKNOWN' AND end_date IS NULL) OR "
            "(end_date_precision <> 'UNKNOWN' AND end_date IS NOT NULL)",
        ),
        (
            "employment_records",
            "ck_employment_date_order",
            "start_date IS NULL OR end_date IS NULL OR start_date <= end_date",
        ),
        (
            "employment_records",
            "ck_employment_probation_order",
            "start_date IS NULL OR probation_end_date IS NULL OR "
            "start_date <= probation_end_date",
        ),
    )
    for table, name, condition in checks:
        op.create_check_constraint(name, table, condition)


def downgrade() -> None:
    """Remove integrity constraints and server defaults added by this revision."""
    for table, name in (
        ("education_records", "ck_education_display_order_non_negative"),
        ("education_records", "ck_education_date_precision_value"),
        ("education_records", "ck_education_period_order"),
        ("employment_records", "ck_employment_display_order_non_negative"),
        ("employment_records", "ck_employment_start_precision_value"),
        ("employment_records", "ck_employment_end_precision_value"),
        ("employment_records", "ck_employment_date_order"),
        ("employment_records", "ck_employment_probation_order"),
    ):
        op.drop_constraint(name, table, type_="check")

    for table, columns in (
        (
            "education_records",
            ("date_precision", "display_order", "publication_status"),
        ),
        (
            "employment_records",
            (
                "start_date_precision",
                "end_date_precision",
                "display_order",
                "publication_status",
            ),
        ),
    ):
        for column in columns:
            op.alter_column(table, column, server_default=None)
