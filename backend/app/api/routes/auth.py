"""
CrimeTrace AI — Auth Routes
POST /api/auth/login — authenticate with 3 hardcoded demo users
GET  /api/auth/me    — return current user from JWT
"""
import logging
from typing import Dict, Any

from fastapi import APIRouter, HTTPException, Depends, status

from app.core.security import create_access_token, hash_password, verify_password
from app.schemas.user import LoginRequest, LoginResponse, UserResponse
from app.api.dependencies import get_current_user

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/auth", tags=["auth"])

# Hardcoded demo users — NEVER REMOVE (SIH demo requirement)
DEMO_USERS: Dict[str, Dict[str, Any]] = {
    "admin@i4c.gov.in": {
        "email": "admin@i4c.gov.in",
        "name": "I4C Admin",
        "role": "admin",
        "department": "Indian Cybercrime Coordination Centre",
        "designation": "System Administrator",
        "password": "admin123",
    },
    "officer@up.police.gov.in": {
        "email": "officer@up.police.gov.in",
        "name": "Inspector Rajesh Kumar",
        "role": "lea",
        "department": "UP Cyber Crime Cell",
        "designation": "Cyber Crime Inspector",
        "password": "lea123",
    },
    "nodal@sbi.co.in": {
        "email": "nodal@sbi.co.in",
        "name": "Priya Sharma",
        "role": "bank",
        "department": "State Bank of India — Fraud Control",
        "designation": "Nodal Officer, CFMC",
        "password": "bank123",
    },
}


@router.post("/login", response_model=LoginResponse)
def login(body: LoginRequest) -> LoginResponse:
    """Authenticate user with email/password. Returns JWT + user info."""
    user_data = DEMO_USERS.get(body.email)
    if not user_data:
        logger.warning("Login attempt with unknown email: %s", body.email)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    if body.password != user_data["password"]:
        logger.warning("Login failed for %s — wrong password", body.email)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    token = create_access_token(
        data={
            "sub": user_data["email"],
            "role": user_data["role"],
            "name": user_data["name"],
        }
    )

    user_response = UserResponse(
        email=user_data["email"],
        name=user_data["name"],
        role=user_data["role"],
        department=user_data.get("department"),
        designation=user_data.get("designation"),
    )

    logger.info("Login successful: %s (role=%s)", body.email, user_data["role"])
    return LoginResponse(
        access_token=token,
        token_type="bearer",
        role=user_data["role"],
        user=user_response,
    )


@router.get("/me", response_model=UserResponse)
def get_me(current_user: Dict[str, Any] = Depends(get_current_user)) -> UserResponse:
    """Return current user info from the JWT payload."""
    email = current_user.get("sub", "")
    user_data = DEMO_USERS.get(email, {})

    return UserResponse(
        email=email,
        name=current_user.get("name", user_data.get("name", "Unknown")),
        role=current_user.get("role", user_data.get("role", "unknown")),
        department=user_data.get("department"),
        designation=user_data.get("designation"),
    )
