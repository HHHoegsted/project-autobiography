---
name: database-migration
description: Design and verify an Alembic database migration.
---

# Database migration

1. Inspect the existing schema, models and migration history.
2. Identify how the change affects existing data and application code.
3. Create an Alembic migration with appropriate constraints.
4. Provide a downgrade where practical and document its limitations.
5. Apply the migration to a development database with representative data.
6. Verify data integrity and relevant application behaviour.
7. Report the results and any deployment or recovery steps.