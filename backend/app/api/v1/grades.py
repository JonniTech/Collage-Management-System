from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.api import deps
from app.models.grade import Grade
from app.models.user import User
from app.schemas.grade import Grade as GradeSchema, GradeCreate, GradeUpdate
from app.utils.access_control import AccessControl

router = APIRouter()

@router.get("/", response_model=List[GradeSchema])
async def read_grades(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user),
):
    queryset = AccessControl.scope_queryset(Grade, current_user)
    return await queryset.offset(skip).limit(limit).prefetch_related("student", "course")

@router.post("/", response_model=GradeSchema)
async def create_grade(
    grade_in: GradeCreate,
    current_user: User = Depends(deps.get_current_active_user),
):
    from app.models.role import UserRole
    if current_user.role not in [UserRole.ADMIN, UserRole.TEACHER]:
        raise HTTPException(status_code=403, detail="Only faculty or admin can submit grades")
    
    # If teacher, verify they teach the course
    if current_user.role == UserRole.TEACHER:
        from app.models.course import Course
        course = await Course.get_or_none(id=grade_in.course_id, teacher=current_user)
        if not course:
            raise HTTPException(status_code=403, detail="You can only submit grades for your own courses")

    grade = await Grade.create(**grade_in.model_dump())
    return grade

@router.put("/{grade_id}", response_model=GradeSchema)
async def update_grade(
    grade_id: str,
    grade_in: GradeUpdate,
    current_user: User = Depends(deps.get_current_active_user),
):
    grade = await Grade.get_or_none(id=grade_id).prefetch_related("course")
    if not grade:
        raise HTTPException(status_code=404, detail="Grade record not found")
    
    from app.models.role import UserRole
    if current_user.role == UserRole.TEACHER and grade.course.teacher_id != current_user.id:
         raise HTTPException(status_code=403, detail="You can only update grades for your own courses")
    elif current_user.role not in [UserRole.ADMIN, UserRole.TEACHER]:
         raise HTTPException(status_code=403, detail="Access denied")

    grade.update_from_dict(grade_in.model_dump(exclude_unset=True))
    await grade.save()
    return grade
