---
applyTo: "**/{Dockerfile*,compose*.yaml,compose*.yml,.env.example,Makefile}"
---

# Infrastructure

- Support local development with Docker Compose on Windows and deployment
  to a Linux server.
- Provide a documented Makefile for application and server operations.
- Include targets for:
  - Building, starting, stopping and restarting services.
  - Viewing service status and logs.
  - Running checks and database migrations.
  - Deploying the GitHub main branch.
  - Backing up and restoring the database.
  - Checking server health, disk usage and available updates.
  - Updating the server operating system and installed packages.
  - Performing routine server maintenance.
- Design server maintenance targets for the chosen Linux distribution.
- Document target effects, prerequisites and required privileges.
- Require explicit invocation for updates, restores and cleanup operations.
- Keep configuration environment-based and document it in .env.example.
- Keep secrets out of images and version control.
- Use persistent storage for PostgreSQL data.
- Use separate database privileges for migrations and application runtime.
- Provide useful health checks where supported.
- Preserve existing volumes and data during development and deployment.
- Document startup, shutdown and relevant configuration changes.
- Verify changes using the affected services.