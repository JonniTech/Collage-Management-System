from fastapi import APIRouter, Depends, HTTPException
from typing import Dict, List
from tortoise import functions as fn
from app.api import deps
from app.models.user import User
from app.models.attendance import Attendance, AttendanceStatus
from app.models.grade import Grade
from app.models.role import UserRole

router = APIRouter()

@router.get("/attendance-stats")
async def get_attendance_stats(
    current_user: User = Depends(deps.get_current_active_superuser)
):
    """
    Returns global attendance statistics (Present vs Absent vs Late).
    """
    stats = await Attendance.all().annotate(count=fn.Count("id")).group_by("status").values("status", "count")
    return stats

@router.get("/academic-performance")
async def get_academic_performance(
    current_user: User = Depends(deps.get_current_active_superuser)
):
    """
    Returns average scores grouped by course.
    """
    performance = await Grade.all().annotate(avg_score=fn.Avg("score")).group_by("course_id").values("course_id", "course__name", "avg_score")
    return performance

@router.get("/campus-overview")
async def get_campus_overview(
    current_user: User = Depends(deps.get_current_active_superuser)
):
    """
    Returns an overview of population counts.
    """
    student_count = await User.filter(role=UserRole.STUDENT).count()
    teacher_count = await User.filter(role=UserRole.TEACHER).count()
    active_courses = await Grade.all().distinct().count() # Proxy for active courses with grades
    
    return {
        "students": student_count,
        "faculty": teacher_count,
        "active_courses": active_courses
    }
