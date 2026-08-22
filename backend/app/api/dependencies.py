"""
CrimeTrace AI — API Dependencies
Owner: Backend Lead | JWT authentication + role-based access dependencies.
"""
import logging
from typing import List, Optional, Dict, Any

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from app.core.security import verify_token

logger = logging.getLogger(__name__)

security = HTTPBearer()


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
) -> Dict[str, Any]:
    """
    Extract and validate the JWT from the Authorization header.
    Returns the decoded payload containing user info.
    """
    token = credentials.credentials
    payload = verify_token(token)
    return payload


def require_role(allowed_roles: List[str]):
    """
    Factory dependency: returns a dependency function that enforces
    role-based access. Usage:

        @router.post("/", dependencies=[Depends(require_role(["admin"]))])
    """
    def role_checker(
        current_user: Dict[str, Any] = Depends(get_current_user),
    ) -> Dict[str, Any]:
        user_role = current_user.get("role", "")
        if user_role not in allowed_roles:
            logger.warning(
                "Access denied: user %s (role=%s) tried to access a route "
                "restricted to %s",
                current_user.get("sub"),
                user_role,
                allowed_roles,
            )
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Access denied. Required roles: {', '.join(allowed_roles)}",
            )
        return current_user

    return role_checker
