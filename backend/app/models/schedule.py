from tortoise import fields, models
from enum import Enum

class DayOfWeek(str, Enum):
    MONDAY = "monday"
    TUESDAY = "tuesday"
    WEDNESDAY = "wednesday"
    THURSDAY = "thursday"
    FRIDAY = "friday"
    SATURDAY = "saturday"
    SUNDAY = "sunday"

class Schedule(models.Model):
    id = fields.UUIDField(pk=True)
    course = fields.ForeignKeyField("models.Course", related_name="schedules")
    room = fields.CharField(max_length=50) # Can be linked to Resource later
    day_of_week = fields.CharEnumField(DayOfWeek)
    start_time = fields.TimeField()
    end_time = fields.TimeField()
    
    class Meta:
        table = "schedules"

    def __str__(self):
        return f"{self.course.name} - {self.day_of_week} ({self.start_time}-{self.end_time})"
