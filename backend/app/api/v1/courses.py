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
    return await queryset.offset(skip).limit(limit).prefetch_related("teacher", "department", "students")

@router.post("/", response_model=CourseSchema)
async def create_course(
    course_in: CourseCreate,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    teacher = await User.get_or_none(id=course_in.teacher_id)
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    
    from app.models.department import Department
    department = await Department.get_or_none(id=course_in.department_id)
    if not department:
        raise HTTPException(status_code=404, detail="Department not found")
    
    course = await Course.create(**course_in.model_dump())
    return await Course.get(id=course.id).prefetch_related("teacher", "department", "students")

@router.get("/{course_id}", response_model=CourseSchema)
async def read_course(
    course_id: str,
    current_user: User = Depends(deps.get_current_active_user),
):
    queryset = AccessControl.scope_queryset(Course, current_user)
    course = await queryset.get_or_none(id=course_id).prefetch_related("teacher", "department", "students")
    if not course:
        raise HTTPException(status_code=404, detail="Course not found or access denied")
    return course

@router.put("/{course_id}", response_model=CourseSchema)
async def update_course(
    course_id: str,
    course_in: CourseUpdate,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    course = await Course.get_or_none(id=course_id)
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    update_data = course_in.model_dump(exclude_unset=True)
    course.update_from_dict(update_data)
    await course.save()
    return await Course.get(id=course.id).prefetch_related("teacher", "department", "students")

@router.delete("/{course_id}")
async def delete_course(
    course_id: str,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    course = await Course.get_or_none(id=course_id)
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    await course.delete()
    return {"message": "Course deleted successfully"}
