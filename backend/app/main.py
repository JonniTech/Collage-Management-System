import asyncio
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from tortoise.contrib.fastapi import register_tortoise
from app.configs.config import settings
from app.api.v1 import (
    auth, users, courses, attendance, announcements, 
    grades, schedules, resources, messages, websocket,
    reports, departments
)
from app.database.tortoise import TORTOISE_ORM

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize Redis
    from app.configs.redis import init_redis
    await init_redis()
    
    # Start Redis PubSub Listener
    from app.realtime.pubsub import redis_pubsub_listener
    pubsub_task = asyncio.create_task(redis_pubsub_listener())
    
    yield
    
    # Shutdown logic
    pubsub_task.cancel()
    try:
        await pubsub_task
    except asyncio.CancelledError:
        pass

def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.PROJECT_NAME,
        openapi_url=f"{settings.API_V1_STR}/openapi.json",
        lifespan=lifespan
    )

    # Set all CORS enabled origins
    if settings.BACKEND_CORS_ORIGINS:
        app.add_middleware(
            CORSMiddleware,
            allow_origins=[str(origin) for origin in settings.BACKEND_CORS_ORIGINS],
            allow_credentials=True,
            allow_methods=["*"],
            allow_headers=["*"],
        )

    # Include Routers
    app.include_router(auth.router, prefix=f"{settings.API_V1_STR}/auth", tags=["auth"])
    app.include_router(users.router, prefix=f"{settings.API_V1_STR}/users", tags=["users"])
    app.include_router(courses.router, prefix=f"{settings.API_V1_STR}/courses", tags=["courses"])
    app.include_router(attendance.router, prefix=f"{settings.API_V1_STR}/attendance", tags=["attendance"])
    app.include_router(announcements.router, prefix=f"{settings.API_V1_STR}/announcements", tags=["announcements"])
    app.include_router(grades.router, prefix=f"{settings.API_V1_STR}/grades", tags=["grades"])
    app.include_router(schedules.router, prefix=f"{settings.API_V1_STR}/schedules", tags=["schedules"])
    app.include_router(resources.router, prefix=f"{settings.API_V1_STR}/resources", tags=["resources"])
    app.include_router(messages.router, prefix=f"{settings.API_V1_STR}/messages", tags=["messages"])
    app.include_router(reports.router, prefix=f"{settings.API_V1_STR}/reports", tags=["reports"])
    app.include_router(departments.router, prefix=f"{settings.API_V1_STR}/departments", tags=["departments"])
    app.include_router(websocket.router, prefix=settings.API_V1_STR, tags=["websocket"])

    # Register Tortoise ORM
    register_tortoise(
        app,
        config=TORTOISE_ORM,
        generate_schemas=True,
        add_exception_handlers=True,
    )

    return app

app = create_app()

