.PHONY: help build start stop restart status logs check backend-check frontend-check migrate seed publish \
	future-deploy future-backup future-restore future-server-health future-server-update \
	future-server-maintenance

help:
	@echo "Local Project Autobiography commands:"
	@echo "  make build          Build local Docker images"
	@echo "  make start          Start the Compose stack in the background"
	@echo "  make stop           Stop services and preserve named volumes"
	@echo "  make restart        Restart the Compose stack"
	@echo "  make status         Show service status and health"
	@echo "  make logs           Follow recent service logs"
	@echo "  make check          Run backend and frontend checks"
	@echo "  make migrate        Apply Alembic migrations explicitly"
	@echo "  make seed           Seed verified résumé facts as draft/unpublished records"
	@echo "  make publish        Publish only the approved education/employment records"

build:
	docker compose build

start:
	docker compose up -d

stop:
	docker compose down

restart:
	docker compose down
	docker compose up -d

status:
	docker compose ps

logs:
	docker compose logs --follow --tail=100

check: backend-check frontend-check

backend-check:
	cd backend && uv run python -m scripts.check

frontend-check:
	pnpm --dir frontend check

migrate:
	cd backend && uv run alembic upgrade head

seed:
	cd backend && uv run python -m scripts.seed_content

publish:
	cd backend && uv run python -m scripts.publish_content

future-deploy future-backup future-restore future-server-health future-server-update future-server-maintenance:
	@echo "Unsupported in this unfinished local-only slice: $@"
	@exit 1
