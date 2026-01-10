from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.api import deps
from app.models.resource import Resource
from app.models.user import User
from app.schemas.resource import Resource as ResourceSchema, ResourceCreate, ResourceUpdate

router = APIRouter()

@router.get("/", response_model=List[ResourceSchema])
async def read_resources(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user),
):
    queryset = Resource.all()
    return await queryset.offset(skip).limit(limit)

@router.post("/", response_model=ResourceSchema)
async def create_resource(
    resource_in: ResourceCreate,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    resource = await Resource.create(**resource_in.model_dump())
    return resource

@router.get("/{resource_id}", response_model=ResourceSchema)
async def read_resource(
    resource_id: str,
    current_user: User = Depends(deps.get_current_active_user),
):
    resource = await Resource.get_or_none(id=resource_id)
    if not resource:
        raise HTTPException(status_code=404, detail="Resource not found")
    return resource

@router.put("/{resource_id}", response_model=ResourceSchema)
async def update_resource(
    resource_id: str,
    resource_in: ResourceUpdate,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    resource = await Resource.get_or_none(id=resource_id)
    if not resource:
        raise HTTPException(status_code=404, detail="Resource not found")
    
    resource.update_from_dict(resource_in.model_dump(exclude_unset=True))
    await resource.save()
    return resource
