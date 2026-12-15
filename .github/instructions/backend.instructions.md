---
applyTo: "backend/**/*.py"
---

# Backend development

- Use Python, FastAPI, SQLAlchemy and Alembic.
- Type-hint function parameters and return values.
- Write clear docstrings for files, modules, classes and functions.
  Document arguments, return values and explicitly raised exceptions
  where applicable.
- Keep HTTP handling, business logic and database access distinct.
- Validate API inputs with Pydantic.
- Keep database models separate from API schemas.
- Enforce publication and authorisation rules in the backend.
- Apply publication rules to related records as well as requested records.
- Use transactions where needed to keep data consistent.
- Manage schema changes through Alembic migrations.
- Use lazy logging interpolation and keep sensitive data out of logs.
- Use Ruff for formatting and linting.
- Add meaningful pytest coverage for implemented behaviour.
- Run relevant checks and report what was verified.