import asyncio
from tortoise import Tortoise
from app.database.tortoise import TORTOISE_ORM
from app.models.course import Course

COURSES = [
    {"code": "BBA101", "name": "Introduction to Business Administration", "description": "Fundamentals of business management, organizational structures, and business environments.", "credits": 3},
    {"code": "HRM201", "name": "Human Resource Management", "description": "Principles of recruiting, training, and managing personnel within an organization.", "credits": 3},
    {"code": "LSC301", "name": "Logistics & Supply Chain Management", "description": "Managing the flow of goods and services, including storage and transportation.", "credits": 4},
    {"code": "ACC101", "name": "Principles of Accounting", "description": "Introduction to financial accounting, bookkeeping, and financial statements.", "credits": 3},
    {"code": "MKT201", "name": "Marketing Essentials", "description": "Understanding consumer behavior, market research, and marketing strategies.", "credits": 3},
    {"code": "FIN301", "name": "Corporate Finance", "description": "Financial planning, asset management, and investment strategies for corporations.", "credits": 3},
    {"code": "ECN101", "name": "Microeconomics", "description": "Study of individual and firm behavior in decision-making and resource allocation.", "credits": 3},
    {"code": "BIT201", "name": "Business Information Technology", "description": "leveraging technology to improve business processes and decision-making.", "credits": 3},
    {"code": "ENT301", "name": "Entrepreneurship", "description": "Developing business ideas, startups, and innovation management.", "credits": 3},
    {"code": "COM101", "name": "Business Communication", "description": "Effective verbal and written communication in professional environments.", "credits": 2},
    {"code": "LAW201", "name": "Business Law", "description": "Legal frameworks, contracts, and regulations affecting business operations.", "credits": 3},
    {"code": "STS101", "name": "Business Statistics", "description": "Statistical methods and data analysis for business decision-making.", "credits": 3},
    {"code": "OPS301", "name": "Operations Management", "description": "Designing and controlling the process of production and business operations.", "credits": 3},
    {"code": "STR401", "name": "Strategic Management", "description": "Long-term planning and competitive advantage strategies for organizations.", "credits": 4},
    {"code": "PRJ401", "name": "Project Management", "description": "Methodologies and tools for planning, executing, and closing projects.", "credits": 3},
]

TEACHER_ID = "e3096c04-4f5d-4d03-aab4-07000422e38b"
DEPARTMENT_ID = "e4dc3188-1afc-44b5-840d-83d7ac70b2e3"

async def seed():
    await Tortoise.init(config=TORTOISE_ORM)
    
    count = 0
    for c_data in COURSES:
        # Check if course exists
        exists = await Course.filter(code=c_data["code"]).exists()
        if not exists:
            await Course.create(
                **c_data,
                teacher_id=TEACHER_ID,
                department_id=DEPARTMENT_ID
            )
            count += 1
            print(f"Created course: {c_data['code']} - {c_data['name']}")
        else:
            print(f"Course {c_data['code']} already exists.")
            
    print(f"Successfully seeded {count} new courses.")
    await Tortoise.close_connections()

if __name__ == "__main__":
    asyncio.run(seed())
