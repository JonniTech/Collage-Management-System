import asyncio
from tortoise import Tortoise
from app.database.tortoise import TORTOISE_ORM
from app.models.user import User
from app.models.department import Department
from app.models.course import Course

async def verify():
    await Tortoise.init(config=TORTOISE_ORM)
    
    teacher_id = "e3096c04-4f5d-4d03-aab4-07000422e38b"
    dept_id = "e4dc3188-1afc-44b5-840d-83d7ac70b2e3"
    
    teacher = await User.get_or_none(id=teacher_id)
    dept = await Department.get_or_none(id=dept_id)
    
    print(f"Teacher {teacher_id} exists: {teacher is not None}")
    print(f"Department {dept_id} exists: {dept is not None}")
    
    courses = await Course.all()
    print(f"Total courses: {len(courses)}")
    
    # Check if any course has a missing teacher or department
    for c in courses:
        try:
            # This will trigger prefetch if we were using it, but let's just check raw IDs
            t_exists = await User.get_or_none(id=c.teacher_id)
            d_exists = await Department.get_or_none(id=c.department_id)
            if not t_exists or not d_exists:
                print(f"Course {c.code} has MISSING dependency: Teacher({c.teacher_id})={'OK' if t_exists else 'MISSING'}, Dept({c.department_id})={'OK' if d_exists else 'MISSING'}")
        except Exception as e:
            print(f"Error checking course {c.code}: {e}")

    await Tortoise.close_connections()

if __name__ == "__main__":
    asyncio.run(verify())
