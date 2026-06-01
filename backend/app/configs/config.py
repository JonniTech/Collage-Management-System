from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List
import os

class Settings(BaseSettings):
    PROJECT_NAME: str = "Smart Campus Management System"
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = os.getenv("SECRET_KEY", "your-secret-key-change-it-in-production")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days

    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgres://neondb_owner:npg_jcxR9Liy5Mzr@ep-dry-thunder-ah3vh4ya-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require")

    def __init__(self, **values):
        super().__init__(**values)
        if self.DATABASE_URL.startswith("postgresql://"):
            self.DATABASE_URL = self.DATABASE_URL.replace("postgresql://", "postgres://", 1)
        
        # Parse URL and remove problematic query parameters
        from urllib.parse import urlparse, urlunparse, parse_qs, urlencode
        u = urlparse(self.DATABASE_URL)
        qs = parse_qs(u.query)
        
        # Remove parameters that asyncpg doesn't support directly in the URL query
        qs.pop('sslmode', None)
        qs.pop('channel_binding', None)
        
        # For Neon/many cloud providers, we should ensure ssl=true is used instead of sslmode
        # For Neon/many cloud providers, we should ensure ssl=true is used instead of sslmode
        if "localhost" not in u.netloc and "127.0.0.1" not in u.netloc:
            qs['ssl'] = ['true']
        else:
            qs.pop('ssl', None)
        
        new_query = urlencode(qs, doseq=True)
        self.DATABASE_URL = urlunparse((u.scheme, u.netloc, u.path, u.params, new_query, u.fragment))

    # Redis
    REDIS_URL: str = os.getenv("REDIS_URL", "redis://localhost:6379/0")

    # CORS
    BACKEND_CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:3001", "http://localhost:8000", "*"]

    model_config = SettingsConfigDict(case_sensitive=True, env_file=".env")

settings = Settings()
