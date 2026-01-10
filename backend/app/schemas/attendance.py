from pydantic import BaseModel
from typing import Optional
from datetime import date
from uuid import UUID
from app.models.attendance import AttendanceStatus

class AttendanceBase(BaseModel):
    student_id: UUID
    course_id: UUID
    date: date
    status: AttendanceStatus
    remarks: Optional[str] = None

class AttendanceCreate(AttendanceBase):
    pass

class AttendanceUpdate(BaseModel):
    status: Optional[AttendanceStatus] = None
    remarks: Optional[str] = None

class Attendance(AttendanceBase):
    id: UUID

    class Config:
        from_attributes = True
