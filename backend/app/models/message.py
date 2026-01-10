from tortoise import fields, models

class Message(models.Model):
    id = fields.UUIDField(pk=True)
    sender = fields.ForeignKeyField("models.User", related_name="sent_messages")
    receiver = fields.ForeignKeyField("models.User", related_name="received_messages")
    content = fields.TextField()
    is_read = fields.BooleanField(default=False)
    created_at = fields.DatetimeField(auto_now_add=True)

    class Meta:
        table = "messages"

    def __str__(self):
        return f"From {self.sender.credential_id} to {self.receiver.credential_id}"

class Notification(models.Model):
    id = fields.UUIDField(pk=True)
    user = fields.ForeignKeyField("models.User", related_name="notifications")
    title = fields.CharField(max_length=200)
    message = fields.TextField()
    is_read = fields.BooleanField(default=False)
    created_at = fields.DatetimeField(auto_now_add=True)

    class Meta:
        table = "notifications"

    def __str__(self):
        return f"Notification for {self.user.credential_id}: {self.title}"
