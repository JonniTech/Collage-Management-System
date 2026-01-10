from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime

class AnnouncementBase(BaseModel):
    title: str
    content: str
    is_global: bool = True
    target_course_id: Optional[UUID] = None

class AnnouncementCreate(AnnouncementBase):
    pass

class Announcement(AnnouncementBase):
    id: UUID
    author_id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
