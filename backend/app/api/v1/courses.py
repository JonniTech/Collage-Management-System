from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.api import deps
from app.models.course import Course
from app.models.user import User
from app.schemas.course import Course as CourseSchema, CourseCreate, CourseUpdate
from app.utils.access_control import AccessControl

router = APIRouter()

@router.get("/", response_model=List[CourseSchema])
async def read_courses(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user),
):
    queryset = AccessControl.scope_queryset(Course, current_user)
    return await queryset.offset(skip).limit(limit).prefetch_related("teacher", "department")

@router.post("/", response_model=CourseSchema)
async def create_course(
    course_in: CourseCreate,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    teacher = await User.get_or_none(id=course_in.teacher_id)
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    
    course = await Course.create(**course_in.model_dump())
    return await Course.get(id=course.id).prefetch_related("teacher", "department")

@router.get("/{course_id}", response_model=CourseSchema)
async def read_course(
    course_id: str,
    current_user: User = Depends(deps.get_current_active_user),
):
    queryset = AccessControl.scope_queryset(Course, current_user)
    course = await queryset.get_or_none(id=course_id).prefetch_related("teacher", "department")
    if not course:
        raise HTTPException(status_code=404, detail="Course not found or access denied")
    return course
