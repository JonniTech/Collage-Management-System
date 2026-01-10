import asyncio
from tortoise import Tortoise, run_async
from app.configs.config import settings
from app.database.tortoise import TORTOISE_ORM
from app.models.user import User
from app.models.department import Department
from app.models.course import Course
from app.models.role import UserRole
from app.auth.auth_service import get_password_hash
from app.models.attendance import Attendance, AttendanceStatus
from app.models.grade import Grade, AssessmentType
from datetime import date, timedelta
import random

async def seed():
    print("Initializing Tortoise ORM...")
    await Tortoise.init(config=TORTOISE_ORM)
    print("Generating schemas...")
    await Tortoise.generate_schemas()

    print("Seeding Departments...")
    dept_cs = await Department.create(code="CS", name="Computer Science", description="Department of Computer Science and Engineering")
    dept_eng = await Department.create(code="ENG", name="Engineering", description="Department of Civil and Mechanical Engineering")
    dept_biz = await Department.create(code="BIZ", name="Business", description="School of Business and Finance")

    print("Seeding Admin...")
    admin = await User.create(
        credential_id="ADMIN/001",
        email="admin@college.edu",
        hashed_password=get_password_hash("admin123"),
        full_name="System Administrator",
        role=UserRole.ADMIN,
        is_superuser=True
    )

    print("Seeding Faculty...")
    faculty_names = ["Dr. Alice Smith", "Prof. Bob Johnson", "Dr. Charlie Brown", "Prof. Diana Prince"]
    faculty_users = []
    for i, name in enumerate(faculty_names):
        f = await User.create(
            credential_id=f"STAFF/{i+1:03}",
            email=f"faculty{i+1}@college.edu",
            hashed_password=get_password_hash("password123"),
            full_name=name,
            role=UserRole.TEACHER,
            department=random.choice([dept_cs, dept_eng, dept_biz])
        )
        faculty_users.append(f)

    print("Seeding Students...")
    students = []
    for i in range(1, 21):
        dept = random.choice([dept_cs, dept_eng, dept_biz])
        year = random.randint(1, 4)
        s = await User.create(
            credential_id=f"REG/2024/{i:03}",
            email=f"student{i}@college.edu",
            hashed_password=get_password_hash("student123"),
            full_name=f"Student {i}",
            role=UserRole.STUDENT,
            department=dept,
            year_of_study=year
        )
        students.append(s)

    print("Seeding Courses...")
    courses = [
        {"code": "CS101", "name": "Intro to Programming", "dept": dept_cs},
        {"code": "CS201", "name": "Data Structures", "dept": dept_cs},
        {"code": "ENG101", "name": "Engineering Drawing", "dept": dept_eng},
        {"code": "BIZ301", "name": "Business Ethics", "dept": dept_biz},
    ]
    
    course_objs = []
    for c_info in courses:
        teacher = random.choice(faculty_users)
        c = await Course.create(
            code=c_info["code"],
            name=c_info["name"],
            department=c_info["dept"],
            teacher=teacher
        )
        # Randomly enroll some students
        enrolled_students = random.sample(students, k=10)
        await c.students.add(*enrolled_students)
        course_objs.append(c)

    print("Seeding Attendance & Grades...")
    today = date.today()
    for course in course_objs:
        enrolled = await course.students.all()
        for student in enrolled:
            # Attendance for last 5 days
            for d in range(5):
                await Attendance.create(
                    student=student,
                    course=course,
                    date=today - timedelta(days=d),
                    status=random.choice([AttendanceStatus.PRESENT, AttendanceStatus.PRESENT, AttendanceStatus.ABSENT])
                )
            
            # One grade record
            await Grade.create(
                student=student,
                course=course,
                assessment_type=AssessmentType.QUIZ,
                score=random.randint(60, 100),
                is_published=True
            )

    print("Seeding complete!")
    await Tortoise.close_connections()

if __name__ == "__main__":
    run_async(seed())
