from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.api import deps
from app.models.schedule import Schedule
from app.models.user import User
from app.schemas.schedule import Schedule as ScheduleSchema, ScheduleCreate, ScheduleUpdate
from app.utils.access_control import AccessControl

router = APIRouter()

@router.get("/", response_model=List[ScheduleSchema])
async def read_schedules(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user),
):
    # Schedule uses Course scoping
    from app.models.course import Course
    allowed_courses = AccessControl.scope_queryset(Course, current_user)
    queryset = Schedule.filter(course__in=await allowed_courses.values_list("id", flat=True))
    return await queryset.offset(skip).limit(limit).prefetch_related("course")

@router.post("/", response_model=ScheduleSchema)
async def create_schedule(
    schedule_in: ScheduleCreate,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    schedule = await Schedule.create(**schedule_in.model_dump())
    return schedule

@router.put("/{schedule_id}", response_model=ScheduleSchema)
async def update_schedule(
    schedule_id: str,
    schedule_in: ScheduleUpdate,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    schedule = await Schedule.get_or_none(id=schedule_id)
    if not schedule:
        raise HTTPException(status_code=404, detail="Schedule not found")
    
    schedule.update_from_dict(schedule_in.model_dump(exclude_unset=True))
    await schedule.save()
    return schedule
