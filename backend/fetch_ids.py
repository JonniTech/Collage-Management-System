import asyncio
from tortoise import Tortoise
from app.database.tortoise import TORTOISE_ORM
from app.models.user import User
from app.models.department import Department

async def get_ids():
    await Tortoise.init(config=TORTOISE_ORM)
    
    teacher = await User.filter(role="teacher").first()
    department = await Department.first()
    
    if teacher:
        print(f"TEACHER_ID={teacher.id}")
    else:
        print("TEACHER_ID=None")
        
    if department:
        print(f"DEPARTMENT_ID={department.id}")
    else:
        print("DEPARTMENT_ID=None")
        
    await Tortoise.close_connections()

if __name__ == "__main__":
    asyncio.run(get_ids())
