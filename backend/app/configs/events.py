from fastapi import FastAPI
from app.configs.redis import init_redis

async def startup_handler(app: FastAPI):
    # Initialize Redis
    await init_redis()

async def shutdown_handler(app: FastAPI):
    pass
