---
name: update-second-brain
description: Assess and preserve durable project knowledge in HH's Second Brain.
---

# Update Second Brain

## Repository

The Second Brain is maintained in
https://github.com/hhhelsingor/second-brain.

Before reading or writing:

1. Verify that the active GitHub account can access the private repository.
2. Read `Readme.md`, `START HERE - Continuity.md` and the relevant category
   index before choosing a note.
3. Read the existing target note before editing it. Do not create a parallel
   note when an appropriate note already exists.

## Placement and format

Use the existing vault categories:

- Project Autobiography project knowledge belongs in
  `Projects/Project Autobiography.md`. Create it if it does not exist.
- Project notes should explain the goal, context, current progress, open
  questions, important decisions and next action.
- Evergreen, reusable knowledge belongs in `Knowledge/`.
- Lasting architectural or product decisions belong in `Decisions/`.
- Operational procedures belong in `Runbooks/`.
- Use `Inbox/` only when the material has not yet been classified.

Project notes use Obsidian Properties in YAML frontmatter following this
pattern:

```yaml
---
type: project
date: YYYY-MM-DD
status: active
subject: Project subject
tags:
  - project
---
```

Preserve the repository's existing naming, linking and formatting
conventions. Update a category index only when the repository structure
requires it.

## Procedure

1. Review the completed work for decisions, discoveries, unresolved
   issues or handover information worth preserving.
2. Inspect the relevant Second Brain index and target note.
3. Update the appropriate note with current, verified information.
4. Report the exact repository path and summary of the update.

For routine work with no durable knowledge, report that no update
was needed. If authentication, repository access or writing is
unavailable, do not claim that knowledge was saved; provide the proposed
note content and identify what remains unsaved.