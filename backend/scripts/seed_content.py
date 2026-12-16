"""Seed verified résumé facts as unpublished local content."""

from datetime import date
from uuid import UUID

from sqlalchemy import select

from app.db import SessionLocal
from app.models.content import EducationRecord, EmploymentRecord

ACADEMY_IT_GROUP = "Akademiuddannelse i IT"
ACADEMY_IT_COURSE_IDS = {
    "11111111-1111-4111-8111-111111111113",
    "11111111-1111-4111-8111-111111111114",
    "11111111-1111-4111-8111-111111111115",
    "11111111-1111-4111-8111-111111111116",
    "11111111-1111-4111-8111-111111111117",
    "11111111-1111-4111-8111-111111111118",
    "11111111-1111-4111-8111-111111111120",
}

EDUCATION = (
    (
        "11111111-1111-4111-8111-111111111111",
        "Laborant",
        "EDUCATION",
        date(2006, 8, 1),
        "MONTH",
        date(2006, 2, 1),
        date(2006, 5, 31),
        10,
        "source:education/laborant",
    ),
    (
        "11111111-1111-4111-8111-111111111112",
        "Grundlæggende Hygiejne og Rengøringsteknik",
        "COURSE",
        date(2016, 5, 1),
        "MONTH",
        None,
        None,
        20,
        "source:education/hygiene-cleaning",
    ),
    (
        "11111111-1111-4111-8111-111111111113",
        "Grundlæggende Programmering",
        "MODULE",
        date(2018, 1, 15),
        "DAY",
        None,
        None,
        30,
        "source:education/basic-programming",
    ),
    (
        "11111111-1111-4111-8111-111111111114",
        "Databaser",
        "MODULE",
        date(2018, 6, 14),
        "DAY",
        None,
        None,
        40,
        "source:education/databases",
    ),
    (
        "11111111-1111-4111-8111-111111111115",
        "IT-Sikkerhed",
        "MODULE",
        date(2018, 4, 11),
        "DAY",
        None,
        None,
        50,
        "source:education/it-security",
    ),
    (
        "11111111-1111-4111-8111-111111111116",
        "Videregående Programmering",
        "MODULE",
        date(2018, 12, 28),
        "DAY",
        None,
        None,
        60,
        "source:education/advanced-programming",
    ),
    (
        "11111111-1111-4111-8111-111111111117",
        "Systemudvikling",
        "MODULE",
        date(2019, 10, 30),
        "DAY",
        None,
        None,
        70,
        "source:education/system-development",
    ),
    (
        "11111111-1111-4111-8111-111111111118",
        "Web-programmering, client-side",
        "MODULE",
        date(2019, 10, 23),
        "DAY",
        None,
        None,
        80,
        "source:education/client-side-web",
    ),
    (
        "11111111-1111-4111-8111-111111111119",
        "Docker course",
        "COURSE",
        date(2021, 4, 4),
        "DAY",
        None,
        None,
        90,
        "source:education/docker",
    ),
    (
        "11111111-1111-4111-8111-111111111120",
        "IoT",
        "MODULE",
        date(2021, 12, 15),
        "DAY",
        None,
        None,
        100,
        "source:education/iot",
    ),
    (
        "11111111-1111-4111-8111-111111111121",
        "Ledelse af Medarbejdere",
        "COURSE",
        date(2015, 12, 2),
        "DAY",
        None,
        None,
        110,
        "source:education/employee-management",
    ),
)

EMPLOYMENT = (
    (
        "22222222-2222-4222-8222-222222222221",
        "Gruppeleder",
        "Region Hovedstaden / Nordsjællands Hospital",
        date(2013, 10, 21),
        date(2013, 11, 1),
        None,
        None,
        10,
        "Ansættelsesbrev.pdf p. 1",
    ),
    (
        "22222222-2222-4222-8222-222222222222",
        "Digital Udvikler",
        "Dagbladet Børsen A/S",
        date(2021, 8, 2),
        date(2021, 8, 2),
        date(2021, 10, 31),
        None,
        20,
        "Ansættelseskontrakt Hans-Henrik Høgsted.pdf p. 1",
    ),
)


def seed() -> None:
    """Insert or update verified facts while keeping records in draft status."""
    with SessionLocal.begin() as session:
        seed_ids = {
            UUID(values[0]) for values in EDUCATION
        } | {UUID(values[0]) for values in EMPLOYMENT}
        published = session.scalars(
            select(EducationRecord).where(
                EducationRecord.id.in_(seed_ids),
                EducationRecord.publication_status == "PUBLISHED",
            )
        ).all()
        published += session.scalars(
            select(EmploymentRecord).where(
                EmploymentRecord.id.in_(seed_ids),
                EmploymentRecord.publication_status == "PUBLISHED",
            )
        ).all()
        if published:
            ids = ", ".join(str(record.id) for record in published)
            raise RuntimeError(
                f"Seed refused: stable records are already published ({ids})"
            )

        for values in EDUCATION:
            (
                record_id,
                title,
                category,
                value,
                precision,
                period_start,
                period_end,
                order,
                source,
            ) = values
            record = session.scalar(
                select(EducationRecord).where(EducationRecord.id == UUID(record_id))
            )
            if record is None:
                record = EducationRecord(id=UUID(record_id))
                session.add(record)
            record.publication_status = "DRAFT"
            record.title = title
            record.category = category
            record.group_label = (
                ACADEMY_IT_GROUP if record_id in ACADEMY_IT_COURSE_IDS else None
            )
            record.date_value = value
            record.date_precision = precision
            record.period_start = period_start
            record.period_end = period_end
            record.display_order = order
            record.source_document_reference = source
        for values in EMPLOYMENT:
            (
                record_id,
                title,
                organisation,
                start_date,
                seniority_date,
                probation_end_date,
                end_date,
                order,
                source,
            ) = values
            record = session.scalar(
                select(EmploymentRecord).where(EmploymentRecord.id == UUID(record_id))
            )
            if record is None:
                record = EmploymentRecord(id=UUID(record_id))
                session.add(record)
            record.publication_status = "DRAFT"
            record.title = title
            record.organisation = organisation
            record.start_date = start_date
            record.start_date_precision = "DAY"
            record.seniority_date = seniority_date
            record.probation_end_date = probation_end_date
            record.end_date = end_date
            record.end_date_precision = "UNKNOWN"
            record.display_order = order
            record.source_document_reference = source


if __name__ == "__main__":
    seed()
