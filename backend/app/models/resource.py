from tortoise import fields, models
from enum import Enum

class ResourceType(str, Enum):
    ROOM = "room"
    LAB = "lab"
    LIBRARY = "library"
    EQUIPMENT = "equipment"
    VEHICLE = "vehicle"

class Resource(models.Model):
    id = fields.UUIDField(pk=True)
    name = fields.CharField(max_length=100)
    type = fields.CharEnumField(ResourceType)
    location = fields.CharField(max_length=200, null=True)
    description = fields.TextField(null=True)
    is_available = fields.BooleanField(default=True)
    metadata = fields.JSONField(null=True) # For specific details like capacity, serial numbers
    
    created_at = fields.DatetimeField(auto_now_add=True)
    updated_at = fields.DatetimeField(auto_now=True)

    class Meta:
        table = "resources"

    def __str__(self):
        return f"{self.name} ({self.type})"
