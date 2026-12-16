# Project Autobiography

An interactive professional résumé and portfolio for HH.

## Local application setup

Prerequisites: Docker Compose, Python 3.13 with [uv](https://docs.astral.sh/uv/),
Node.js 22.19.0 with pnpm, and Git.

1. Copy `.env.example` to `.env` and change local passwords if desired.
2. Start the development stack: `docker compose up --build`.
3. Open the frontend at <http://localhost:5173>.
4. Check the API at <http://localhost:8000/api/v1/health>.
5. Apply migrations explicitly from the repository root: `make migrate`
   (or from `backend`: `uv run alembic upgrade head`). Alembic reads the
   PostgreSQL credentials from `.env`; special characters in passwords are
   supported.
6. Stop services with `docker compose down`; add `-v` only when intentionally
   deleting the named PostgreSQL volume.
7. Seed the verified résumé facts with `make seed` after migrations. The
   repeatable seed intentionally creates draft/unpublished records; they are
   not returned by the public résumé endpoints until explicitly published.
8. Publish the approved education and employment records with `make publish`.
   This is a separate, explicit operation. It uses a fixed allowlist, never
   publishes other categories or source/private fields, and is safe to repeat
   after a successful publication.

The protected administration surface is available at
<http://localhost:5173/admin/>. It remains disabled until both
`ADMIN_PASSWORD_HASH` and `ADMIN_SESSION_SECRET` are configured. Generate a
password hash without storing the password in the repository:

```powershell
cd backend
uv run python -m scripts.hash_admin_password
```

Copy the printed hash and a long random value into `.env` as
`ADMIN_PASSWORD_HASH` and `ADMIN_SESSION_SECRET`, then restart the backend.
The administration editor manages profile, contact and professional-link
records; new content remains a draft until explicitly published. Do not put
real credentials in `.env.example` or source control.

The backend uses synchronous SQLAlchemy sessions and regular synchronous FastAPI
route functions. FastAPI executes these handlers in its worker threadpool,
which keeps blocking database I/O off the event loop. Migrations use the
separate migrator database account and are never run automatically at startup.

Run backend checks from `backend` with `uv run python -m scripts.check`; run
frontend checks from `frontend` with `pnpm check`.
With the stack running, the browser smoke check is `pnpm test:e2e` from
`frontend` (install Playwright browsers once with `pnpm exec playwright install`).

The root `Makefile` covers the safe local operations for this slice:
`build`, `start`, `stop`, `restart`, `status`, `logs`, `check`, `migrate`,
`seed` and `publish`. The seed contains only verified résumé facts and does not
import transcript grades/results or private contract contents.
Deployment, backup/restore and server-maintenance operations are intentionally
unsupported until the application has a deployment design.

## Project documentation

- [Vision](docs/vision.md)
- [Roadmap](docs/roadmap.md)
- [Agentic architecture](docs/agentic-architecture.md)
- [Shared project contracts](AGENTS.md)
