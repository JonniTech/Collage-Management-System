import asyncio
import httpx
from app.auth.auth_service import get_password_hash
from app.models.user import User
from app.models.role import UserRole
from tortoise import Tortoise
from app.database.tortoise import TORTOISE_ORM
import jwt
from datetime import datetime, timedelta
from app.configs.config import settings

async def get_token():
    await Tortoise.init(config=TORTOISE_ORM)
    admin = await User.get_or_none(email="admin@college.edu")
    if not admin:
        print("Admin not found")
        await Tortoise.close_connections()
        return None
    
    # Generate token manually to avoid needing the full app for auth
    expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode = {"exp": expire, "sub": str(admin.id)}
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    
    await Tortoise.close_connections()
    return encoded_jwt

async def test_api():
    token = await get_token()
    if not token: return
    
    async with httpx.AsyncClient() as client:
        response = await client.get(
            "http://localhost:8000/api/v1/courses",
            headers={"Authorization": f"Bearer {token}"}
        )
        print(f"Status: {response.status_code}")
        print(f"Response: {response.text}")

if __name__ == "__main__":
    asyncio.run(test_api())
