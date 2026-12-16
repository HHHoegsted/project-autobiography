"""Publish the explicitly approved local education and employment records."""

from collections.abc import Sequence
from uuid import UUID

from sqlalchemy import select

from app.db import SessionLocal
from app.models.content import EducationRecord, EmploymentRecord
from scripts.seed_content import EDUCATION, EMPLOYMENT

APPROVED_EDUCATION_IDS: tuple[UUID, ...] = tuple(
    UUID(values[0]) for values in EDUCATION
)
APPROVED_EMPLOYMENT_IDS: tuple[UUID, ...] = tuple(
    UUID(values[0]) for values in EMPLOYMENT
)


def _publish_records(
    records: Sequence[EducationRecord | EmploymentRecord],
    expected_ids: Sequence[UUID],
    category: str,
) -> int:
    """Validate a stable allowlist and return the number of records to publish."""
    records_by_id = {record.id: record for record in records}
    missing = [
        record_id for record_id in expected_ids if record_id not in records_by_id
    ]
    if missing:
        raise RuntimeError(
            f"Publication refused: missing approved {category} record(s): "
            + ", ".join(str(record_id) for record_id in missing)
        )

    states = {record.publication_status for record in records}
    if states == {"PUBLISHED"}:
        return 0
    if states != {"DRAFT"}:
        raise RuntimeError(
            f"Publication refused: approved {category} records have mixed "
            "publication status; resolve the conflict before retrying"
        )
    for record in records:
        record.publication_status = "PUBLISHED"
    return len(records)


def publish() -> int:
    """Publish only the approved education and employment records.

    Returns:
        The number of records changed from ``DRAFT`` to ``PUBLISHED``.

    Raises:
        RuntimeError: If an approved record is missing or has a conflicting
            mixed publication state.
    """
    with SessionLocal.begin() as session:
        education = session.scalars(
            select(EducationRecord).where(
                EducationRecord.id.in_(APPROVED_EDUCATION_IDS)
            )
        ).all()
        employment = session.scalars(
            select(EmploymentRecord).where(
                EmploymentRecord.id.in_(APPROVED_EMPLOYMENT_IDS)
            )
        ).all()
        changed = _publish_records(
            education, APPROVED_EDUCATION_IDS, "education"
        )
        changed += _publish_records(
            employment, APPROVED_EMPLOYMENT_IDS, "employment"
        )
    return changed


if __name__ == "__main__":
    changed = publish()
    if changed:
        print(f"Published {changed} approved education/employment record(s).")
    else:
        print("Approved education/employment records are already published.")
