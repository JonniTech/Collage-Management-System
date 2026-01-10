from app.configs.config import settings

TORTOISE_ORM = {
    "connections": {"default": settings.DATABASE_URL},
    "apps": {
        "models": {
            "models": [
                "app.models.user",
                "app.models.department",
                "app.models.course",
                "app.models.attendance",
                "app.models.announcement",
                "app.models.schedule",
                "app.models.grade",
                "app.models.resource",
                "app.models.message",
                "aerich.models",
            ],
            "default_connection": "default",
        },
    },
}
