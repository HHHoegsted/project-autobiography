"""Authentication helpers for the single-owner administration surface."""

import base64
import hashlib
import hmac
import secrets
import time
from dataclasses import dataclass

from fastapi import HTTPException, Request, status

SESSION_COOKIE = "autobiography_admin_session"


@dataclass(frozen=True)
class AdminSession:
    """Verified administration session claims."""

    username: str
    expires_at: int


def hash_password(password: str) -> str:
    """Create a scrypt password hash suitable for environment configuration."""
    salt = secrets.token_bytes(16)
    derived = hashlib.scrypt(
        password.encode(),
        salt=salt,
        n=16384,
        r=8,
        p=1,
        dklen=32,
    )
    return ":".join(
        (
            "scrypt",
            "16384",
            "8",
            "1",
            base64.urlsafe_b64encode(salt).decode(),
            base64.urlsafe_b64encode(derived).decode(),
        )
    )


def verify_password(password: str, encoded_hash: str) -> bool:
    """Verify a password against a scrypt hash encoded for configuration."""
    try:
        separator = ":" if ":" in encoded_hash else "$"
        algorithm, n, r, p, salt, expected = encoded_hash.split(separator)
        if algorithm != "scrypt":
            return False
        derived = hashlib.scrypt(
            password.encode(),
            salt=base64.urlsafe_b64decode(salt.encode()),
            n=int(n),
            r=int(r),
            p=int(p),
            dklen=32,
        )
    except (ValueError, TypeError):
        return False
    return hmac.compare_digest(
        base64.urlsafe_b64encode(derived).decode(),
        expected,
    )


def create_session(username: str, secret: str, ttl_seconds: int) -> str:
    """Create a signed, expiring administration session token."""
    expires_at = int(time.time()) + ttl_seconds
    payload = f"{username}|{expires_at}".encode()
    encoded_payload = base64.urlsafe_b64encode(payload).decode().rstrip("=")
    signature = hmac.new(
        secret.encode(), encoded_payload.encode(), hashlib.sha256
    ).digest()
    encoded_signature = base64.urlsafe_b64encode(signature).decode().rstrip("=")
    return f"{encoded_payload}.{encoded_signature}"


def verify_session(token: str, secret: str) -> AdminSession | None:
    """Return verified session claims or ``None`` for an invalid token."""
    try:
        encoded_payload, encoded_signature = token.split(".", 1)
        expected = hmac.new(
            secret.encode(), encoded_payload.encode(), hashlib.sha256
        ).digest()
        actual = base64.urlsafe_b64decode(
            encoded_signature + "=" * (-len(encoded_signature) % 4)
        )
        if not hmac.compare_digest(actual, expected):
            return None
        payload = base64.urlsafe_b64decode(
            encoded_payload + "=" * (-len(encoded_payload) % 4)
        ).decode()
        username, expires_at = payload.split("|", 1)
        expires = int(expires_at)
    except (ValueError, TypeError):
        return None
    if expires <= int(time.time()):
        return None
    return AdminSession(username=username, expires_at=expires)


def require_admin(request: Request) -> AdminSession:
    """Require a valid administration session for a protected route."""
    from app.config import get_settings

    settings = get_settings()
    token = request.cookies.get(SESSION_COOKIE)
    session = (
        verify_session(token, settings.admin_session_secret)
        if token and settings.admin_session_secret
        else None
    )
    if session is None or session.username != settings.admin_username:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Administration authentication required",
        )
    return session
