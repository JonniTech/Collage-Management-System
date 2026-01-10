from pydantic import BaseModel
from typing import Optional, Any
from uuid import UUID
from app.models.resource import ResourceType

class ResourceBase(BaseModel):
    name: str
    type: ResourceType
    location: Optional[str] = None
    description: Optional[str] = None
    is_available: bool = True
    metadata: Optional[Any] = None

class ResourceCreate(ResourceBase):
    pass

class ResourceUpdate(BaseModel):
    name: Optional[str] = None
    type: Optional[ResourceType] = None
    location: Optional[str] = None
    description: Optional[str] = None
    is_available: Optional[bool] = None
    metadata: Optional[Any] = None

class Resource(ResourceBase):
    id: UUID

    class Config:
        from_attributes = True
