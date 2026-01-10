from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import time
from app.models.schedule import DayOfWeek

class ScheduleBase(BaseModel):
    course_id: UUID
    room: str
    day_of_week: DayOfWeek
    start_time: time
    end_time: time

class ScheduleCreate(ScheduleBase):
    pass

class ScheduleUpdate(BaseModel):
    room: Optional[str] = None
    day_of_week: Optional[DayOfWeek] = None
    start_time: Optional[time] = None
    end_time: Optional[time] = None

class Schedule(ScheduleBase):
    id: UUID

    class Config:
        from_attributes = True
