from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.api import deps
from app.models.attendance import Attendance
from app.models.user import User
from app.schemas.attendance import Attendance as AttendanceSchema, AttendanceCreate, AttendanceUpdate
from app.utils.access_control import AccessControl

router = APIRouter()

@router.get("/", response_model=List[AttendanceSchema])
async def read_attendances(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user),
):
    queryset = AccessControl.scope_queryset(Attendance, current_user)
    return await queryset.offset(skip).limit(limit).prefetch_related("student", "course")

@router.post("/", response_model=AttendanceSchema)
async def create_attendance(
    attendance_in: AttendanceCreate,
    current_user: User = Depends(deps.get_current_active_user),
):
    from app.models.role import UserRole
    if current_user.role not in [UserRole.ADMIN, UserRole.TEACHER]:
        raise HTTPException(status_code=403, detail="Only faculty or admin can record attendance")
    
    # If teacher, verify they teach the course
    if current_user.role == UserRole.TEACHER:
        from app.models.course import Course
        course = await Course.get_or_none(id=attendance_in.course_id, teacher=current_user)
        if not course:
            raise HTTPException(status_code=403, detail="You can only take attendance for your own courses")

    attendance = await Attendance.create(**attendance_in.model_dump())
    return attendance

@router.put("/{attendance_id}", response_model=AttendanceSchema)
async def update_attendance(
    attendance_id: str,
    attendance_in: AttendanceUpdate,
    current_user: User = Depends(deps.get_current_active_user),
):
    attendance = await Attendance.get_or_none(id=attendance_id).prefetch_related("course")
    if not attendance:
        raise HTTPException(status_code=404, detail="Attendance record not found")
    
    from app.models.role import UserRole
    if current_user.role == UserRole.TEACHER and attendance.course.teacher_id != current_user.id:
         raise HTTPException(status_code=403, detail="You can only update attendance for your own courses")
    elif current_user.role not in [UserRole.ADMIN, UserRole.TEACHER]:
         raise HTTPException(status_code=403, detail="Access denied")

    attendance.update_from_dict(attendance_in.model_dump(exclude_unset=True))
    await attendance.save()
    return attendance
