"""FastAPI application entry point."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.routers import content, health, profile

settings = get_settings()
app = FastAPI(title="Project Autobiography API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"],
)
app.include_router(health.router, prefix="/api/v1")
app.include_router(content.router, prefix="/api/v1")
app.include_router(content.admin_router, prefix="/api/v1")
app.include_router(profile.router, prefix="/api/v1")
app.include_router(profile.admin_router, prefix="/api/v1")
