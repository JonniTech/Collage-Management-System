from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.api import deps
from app.models.department import Department
from app.models.user import User
from app.schemas.department import Department as DepartmentSchema, DepartmentCreate, DepartmentUpdate
from app.models.role import UserRole

router = APIRouter()

@router.get("/", response_model=List[DepartmentSchema])
async def read_departments(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user),
):
    return await Department.all().offset(skip).limit(limit)

@router.post("/", response_model=DepartmentSchema)
async def create_department(
    dept_in: DepartmentCreate,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    department = await Department.create(**dept_in.model_dump())
    return department

@router.get("/{dept_id}", response_model=DepartmentSchema)
async def read_department(
    dept_id: str,
    current_user: User = Depends(deps.get_current_active_user),
):
    department = await Department.get_or_none(id=dept_id)
    if not department:
        raise HTTPException(status_code=404, detail="Department not found")
    return department

@router.put("/{dept_id}", response_model=DepartmentSchema)
async def update_department(
    dept_id: str,
    dept_in: DepartmentUpdate,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    department = await Department.get_or_none(id=dept_id)
    if not department:
        raise HTTPException(status_code=404, detail="Department not found")
    
    update_data = dept_in.model_dump(exclude_unset=True)
    department.update_from_dict(update_data)
    await department.save()
    return department

@router.delete("/{dept_id}")
async def delete_department(
    dept_id: str,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    department = await Department.get_or_none(id=dept_id)
    if not department:
        raise HTTPException(status_code=404, detail="Department not found")
    await department.delete()
    return {"message": "Department deleted successfully"}
