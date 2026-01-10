from tortoise import fields, models

class Announcement(models.Model):
    id = fields.UUIDField(pk=True)
    title = fields.CharField(max_length=200)
    content = fields.TextField()
    author = fields.ForeignKeyField("models.User", related_name="announcements")
    is_global = fields.BooleanField(default=True)
    target_course = fields.ForeignKeyField("models.Course", related_name="announcements", null=True)
    created_at = fields.DatetimeField(auto_now_add=True)
    updated_at = fields.DatetimeField(auto_now=True)

    class Meta:
        table = "announcements"
