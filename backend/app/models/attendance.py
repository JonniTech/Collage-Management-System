from tortoise import fields, models
from enum import Enum

class AttendanceStatus(str, Enum):
    PRESENT = "present"
    ABSENT = "absent"
    LATE = "late"
    EXCUSED = "excused"

class Attendance(models.Model):
    id = fields.UUIDField(pk=True)
    student = fields.ForeignKeyField("models.User", related_name="attendances")
    course = fields.ForeignKeyField("models.Course", related_name="attendances")
    date = fields.DateField()
    status = fields.CharEnumField(AttendanceStatus, default=AttendanceStatus.PRESENT)
    remarks = fields.TextField(null=True)
    created_at = fields.DatetimeField(auto_now_add=True)

    class Meta:
        table = "attendance"
        unique_together = (("student", "course", "date"),)
