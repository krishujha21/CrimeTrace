"""
CrimeTrace AI — Application Configuration
Owner: Backend Lead | All env vars defined here with types and defaults.
All settings read from this module only — never os.environ.get() in routes.
"""
from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """Central settings object sourced from environment variables."""

    # Application
    APP_ENV: str = "development"
    SECRET_KEY: str = "change-this-to-a-random-secret-key"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    # Database
    DATABASE_URL: str = "sqlite:///./crimetrace_dev.db"

    # Redis
    REDIS_URL: str = "redis://localhost:6379"

    # Blockchain
    FABRIC_ENABLED: bool = False
    FABRIC_CHANNEL: str = "crimetrace-channel"
    FABRIC_CHAINCODE: str = "crimetrace-cc"

    # Notifications
    SMTP_EMAIL: Optional[str] = None
    SMTP_PASSWORD: Optional[str] = None
    ALERT_WEBHOOK_URL: Optional[str] = None

    # Frontend
    FRONTEND_URL: str = "https://crimetrace-phi.vercel.app"

    @property
    def is_dev(self) -> bool:
        """Returns True if running in development mode."""
        return self.APP_ENV == "development"

    @property
    def is_sqlite(self) -> bool:
        """Returns True if using SQLite (local dev without Postgres)."""
        return self.DATABASE_URL.startswith("sqlite")

    model_config = {
        "env_file": ".env",
        "extra": "ignore",
    }


settings = Settings()
