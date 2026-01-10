from tortoise import fields, models
from app.models.role import UserRole

class User(models.Model):
    id = fields.UUIDField(pk=True)
    # College-specific credential ID (e.g., student registration number, staff ID)
    credential_id = fields.CharField(max_length=50, unique=True, index=True)
    email = fields.CharField(max_length=255, unique=True, index=True)
    hashed_password = fields.CharField(max_length=255)
    full_name = fields.CharField(max_length=100, null=True)
    role = fields.CharEnumField(UserRole, default=UserRole.STUDENT)
    
    # College Specific Fields
    department = fields.ForeignKeyField("models.Department", related_name="users", null=True)
    year_of_study = fields.IntField(null=True)  # Applicable for students
    contact_number = fields.CharField(max_length=20, null=True)
    address = fields.TextField(null=True)
    
    is_active = fields.BooleanField(default=True)
    is_superuser = fields.BooleanField(default=False)
    created_at = fields.DatetimeField(auto_now_add=True)
    updated_at = fields.DatetimeField(auto_now=True)

    # Relationships
    courses = fields.ManyToManyField("models.Course", related_name="students", through="enrollments")

    class Meta:
        table = "users"

    def __str__(self):
        return f"{self.credential_id} ({self.role})"
