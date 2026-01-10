from tortoise import fields, models

class Department(models.Model):
    id = fields.UUIDField(pk=True)
    code = fields.CharField(max_length=10, unique=True, index=True)
    name = fields.CharField(max_length=100)
    description = fields.TextField(null=True)
    head_of_department_id = fields.UUIDField(null=True)
    created_at = fields.DatetimeField(auto_now_add=True)
    updated_at = fields.DatetimeField(auto_now=True)

    class Meta:
        table = "departments"

    def __str__(self):
        return f"{self.code} - {self.name}"
