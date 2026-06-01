from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime

class DepartmentBase(BaseModel):
    code: str
    name: str
    description: Optional[str] = None
    head_of_department_id: Optional[UUID] = None

class DepartmentCreate(DepartmentBase):
    pass

class DepartmentUpdate(BaseModel):
    code: Optional[str] = None
    name: Optional[str] = None
    description: Optional[str] = None
    head_of_department_id: Optional[UUID] = None

class DepartmentInDBBase(DepartmentBase):
    id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class Department(DepartmentInDBBase):
    pass
