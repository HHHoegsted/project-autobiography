"""Establish the initial migration history.

Revision ID: 20261215_0001
Revises:
"""

from collections.abc import Sequence

revision: str = "20261215_0001"
down_revision: str | None = None
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Establish the initial migration revision without application tables."""


def downgrade() -> None:
    """Revert the initial empty application schema."""
