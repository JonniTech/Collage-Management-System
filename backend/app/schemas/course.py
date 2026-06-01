from pydantic import BaseModel
from typing import Optional, List
from uuid import UUID
from datetime import datetime
from app.schemas.user import User
from app.schemas.department import Department

class CourseBase(BaseModel):
    code: str
    name: str
    description: Optional[str] = None
    credits: int = 3
    semester: int = 1

class CourseCreate(CourseBase):
    teacher_id: UUID
    department_id: UUID

class CourseUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    credits: Optional[int] = None
    semester: Optional[int] = None
    teacher_id: Optional[UUID] = None
    department_id: Optional[UUID] = None

class Course(CourseBase):
    id: UUID
    teacher: Optional[User] = None
    department: Optional[Department] = None
    students_count: int = 0
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
