from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.api import deps
from app.models.announcement import Announcement
from app.models.user import User
from app.schemas.announcement import Announcement as AnnouncementSchema, AnnouncementCreate
from app.models.role import UserRole

router = APIRouter()

@router.get("/", response_model=List[AnnouncementSchema])
async def read_announcements(
    skip: int = 0,
    limit: int = 50,
    current_user: User = Depends(deps.get_current_active_user),
):
    # Global announcements or announcements for courses student is enrolled in
    if current_user.role == UserRole.STUDENT:
        from app.models.course import Course
        enrolled_courses = await Course.filter(students=current_user).values_list("id", flat=True)
        queryset = Announcement.filter(is_global=True) | Announcement.filter(target_course_id__in=enrolled_courses)
    else:
        queryset = Announcement.all()
        
    return await queryset.order_by("-created_at").offset(skip).limit(limit)

@router.post("/", response_model=AnnouncementSchema)
async def create_announcement(
    announcement_in: AnnouncementCreate,
    current_user: User = Depends(deps.get_current_active_user),
):
    if current_user.role not in [UserRole.ADMIN, UserRole.TEACHER]:
        raise HTTPException(status_code=403, detail="Only faculty and admins can create announcements")
    
    announcement = await Announcement.create(
        **announcement_in.model_dump(),
        author=current_user
    )
    return announcement
