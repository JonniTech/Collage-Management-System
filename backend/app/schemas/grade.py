from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime
from decimal import Decimal
from app.models.grade import AssessmentType

class GradeBase(BaseModel):
    student_id: UUID
    course_id: UUID
    assessment_type: AssessmentType
    score: Decimal
    max_score: Decimal = Decimal("100.00")
    remarks: Optional[str] = None
    is_published: bool = False

class GradeCreate(GradeBase):
    pass

class GradeUpdate(BaseModel):
    score: Optional[Decimal] = None
    max_score: Optional[Decimal] = None
    remarks: Optional[str] = None
    is_published: Optional[bool] = None

class Grade(GradeBase):
    id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
