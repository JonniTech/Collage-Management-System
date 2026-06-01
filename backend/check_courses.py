import asyncio
from tortoise import Tortoise
from app.database.tortoise import TORTOISE_ORM
from app.models.course import Course

async def check_courses():
    await Tortoise.init(config=TORTOISE_ORM)
    
    courses = await Course.all()
    print(f"TOTAL_COURSES={len(courses)}")
    for c in courses:
        print(f"COURSE: {c.code} - {c.name}")
        
    await Tortoise.close_connections()

if __name__ == "__main__":
    asyncio.run(check_courses())
