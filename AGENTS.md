# Project Autobiography

Project Autobiography is a bilingual professional résumé and portfolio.
Visitors can read a conventional résumé, explore the evidence behind a
competency, browse project case studies and download a printable CV.

## Where to start

Start with the assigned work item and its acceptance criteria. Consult
the relevant project document when a decision depends on it.

| Question | Source |
|---|---|
| Who are we building for, and what should their experience be? | `docs/vision.md` |
| Which milestone does this work support, and how is it accepted? | `docs/roadmap.md` |
| Who owns implementation, review and verification? | `docs/agentic-architecture.md` |

The repository uses `.github/copilot-instructions.md` for the development
workflow, `.github/instructions/` for file-specific conventions,
`.github/agents/` for specialist roles and `.github/skills/` for reusable
procedures.

## Application contracts

- The monorepo contains a Python and FastAPI backend and a separate React
  and TypeScript frontend. PostgreSQL stores the authoritative résumé
  content. Docker Compose runs the application locally.
- The backend owns business rules, publication decisions and authorisation.
  The frontend may repeat validation to give visitors immediate feedback.
- Public API routes use `/api/v1`. Keep API schemas, frontend consumers and
  relevant verification in agreement when changing a contract.
- Manage schema changes through Alembic. Use separate database privileges
  for migrations and application runtime.
- The website, competency explorer, simulated terminal and generated CV
  draw professional facts from the same published records. An edit to an
  employment date must reach every surface that displays it.
- The deployed application runs independently of Copilot, MCP servers,
  development hooks and the Second Brain.

## Publication and professional accuracy

- Only explicitly published content may appear on public surfaces.
  Apply this rule to related records as well as the requested record.
  A published competency linked to a draft project must reveal neither
  the project's title nor its identifier.
- Administrative previews require backend authorisation. Public downloads
  follow the same publication rules as the public website.
- HH confirms professional claims. Preserve uncertainty when a date,
  qualification, responsibility or impact figure is missing. Request the
  fact if the assignment depends on it.
- Danish and English versions describe the same underlying experience.
  Translations must preserve the meaning and strength of the original
  claim.
- Use synthetic or explicitly approved, appropriately anonymised material
  in professional demonstrations. Keep credentials, private contact
  details and confidential employer information out of public examples.

## Visitor experience

- Keep employment history, education, competencies, projects and contact
  information accessible through conventional navigation.
- Provide a keyboard-accessible route to information presented through
  graphs, animation or other interactive features. Respect reduced-motion
  preferences.
- Represent competencies through evidence. A visitor exploring Python
  should be able to find a relevant project, role or educational activity.
- The simulated terminal exposes predefined résumé commands. Its input
  must never reach an operating system shell.

## Working in the repository

- HH owns product direction, architectural decisions and final acceptance.
  Work within the approved assignment and preserve existing developer work.
- Use English for source code, identifiers and technical documentation.
  Public-facing content supports Danish and English.
- Update affected consumers and documentation alongside a contract change.
  Verify behaviour at the surface where the acceptance criterion applies.
- Report what was actually checked and identify anything still unverified.