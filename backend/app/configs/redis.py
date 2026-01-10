import redis.asyncio as redis
from app.configs.config import settings

async def get_redis_connection():
    return redis.from_url(settings.REDIS_URL, decode_responses=True)

async def init_redis():
    r = await get_redis_connection()
    try:
        await r.ping()
        print("Successfully connected to Redis Cloud!")
    except Exception as e:
        print(f"Failed to connect to Redis: {e}")
    finally:
        await r.close()
