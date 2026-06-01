from tortoise import fields, models

class Course(models.Model):
    id = fields.UUIDField(pk=True)
    code = fields.CharField(max_length=20, unique=True)
    name = fields.CharField(max_length=100)
    description = fields.TextField(null=True)
    credits = fields.IntField(default=3)
    semester = fields.IntField(default=1)
    
    department = fields.ForeignKeyField("models.Department", related_name="courses")
    teacher = fields.ForeignKeyField("models.User", related_name="teaching_courses")
    
    created_at = fields.DatetimeField(auto_now_add=True)
    updated_at = fields.DatetimeField(auto_now=True)

    @property
    def students_count(self) -> int:
        # Note: This requires the students relation to be fetched or it might be slow/complex
        # For simplicity in this context, we'll assume it's handled or we can just use the length of the students list if it's prefetched
        if hasattr(self, "students"):
            # If prefetched, this might be a list or a QuerySet
            try:
                return len(self.students)
            except:
                return 0
        return 0

    class Meta:
        table = "courses"

    def __str__(self):
        return f"{self.code} - {self.name}"
