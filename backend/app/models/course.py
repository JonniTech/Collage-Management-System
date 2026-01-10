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

    class Meta:
        table = "courses"

    def __str__(self):
        return f"{self.code} - {self.name}"
