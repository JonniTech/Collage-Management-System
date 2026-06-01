import asyncio
from app.auth.auth_service import get_password_hash
from app.models.user import User
from app.models.role import UserRole
from tortoise import Tortoise
from app.database.tortoise import TORTOISE_ORM
import jwt
from datetime import datetime, timedelta
from app.configs.config import settings
import json
from app.api.v1.courses import read_courses
from fastapi import Request

async def test_read_courses():
    await Tortoise.init(config=TORTOISE_ORM)
    admin = await User.get_or_none(email="admin@college.edu")
    if not admin:
        print("Admin not found")
        await Tortoise.close_connections()
        return
    
    courses = await read_courses(current_user=admin)
    print(f"Total courses returned: {len(courses)}")
    
    if len(courses) > 0:
        c = courses[0]
        # We need to use the model's to_dict or pydantic model to see the fields
        # But wait, read_courses returns a queryset or list of models if not wrapped in FastAPI response_model
        # Actually Tortoise queryset returns models.
        
        from app.schemas.course import Course as CourseSchema
        schema_data = [CourseSchema.from_orm(course).model_dump() for course in courses]
        
        print("First course sample:")
        print(json.dumps(schema_data[0], indent=2, default=str))
        
        # Check for key fields
        first = schema_data[0]
        required = ["id", "code", "name", "credits", "semester", "teacher", "department", "students_count"]
        missing = [f for f in required if f not in first]
        if missing:
            print(f"MISSING FIELDS: {missing}")
        else:
            print("All required fields present.")

    await Tortoise.close_connections()

if __name__ == "__main__":
    asyncio.run(test_read_courses())
