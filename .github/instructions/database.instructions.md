---
applyTo: "backend/**/models/**/*.py,backend/**/migrations/**/*.py,backend/alembic/**/*.py"
---

# Database development

- Use PostgreSQL as the authoritative source of résumé data.
- Manage schema changes through Alembic migrations.
- Define relationships, foreign keys and integrity constraints explicitly.
- Keep publication status and translations in mind when modelling data.
- Use separate privileges for application runtime and migrations.
- Use transactions where needed to preserve consistency.
- Keep development seed data repeatable and separate from real content.
- Preserve existing data when designing migrations.
- Verify migrations and relevant data integrity rules.
- Document any migration that requires manual intervention.