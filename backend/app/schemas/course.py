from pydantic import BaseModel
from typing import Optional, List
from uuid import UUID
from datetime import datetime
from app.schemas.user import User

class CourseBase(BaseModel):
    code: str
    name: str
    description: Optional[str] = None

class CourseCreate(CourseBase):
    teacher_id: UUID

class CourseUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    teacher_id: Optional[UUID] = None

class Course(CourseBase):
    id: UUID
    teacher: User
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
