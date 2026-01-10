from tortoise import fields, models
from enum import Enum

class AssessmentType(str, Enum):
    ASSIGNMENT = "assignment"
    QUIZ = "quiz"
    MIDTERM = "midterm"
    FINAL = "final"
    PROJECT = "project"

class Grade(models.Model):
    id = fields.UUIDField(pk=True)
    student = fields.ForeignKeyField("models.User", related_name="grades")
    course = fields.ForeignKeyField("models.Course", related_name="grades")
    assessment_type = fields.CharEnumField(AssessmentType)
    score = fields.DecimalField(max_digits=5, decimal_places=2)
    max_score = fields.DecimalField(max_digits=5, decimal_places=2, default=100.00)
    remarks = fields.TextField(null=True)
    is_published = fields.BooleanField(default=False)
    created_at = fields.DatetimeField(auto_now_add=True)
    updated_at = fields.DatetimeField(auto_now=True)

    class Meta:
        table = "grades"
        unique_together = (("student", "course", "assessment_type"),)

    def __str__(self):
        return f"{self.student.credential_id} - {self.course.code}: {self.score}/{self.max_score}"
