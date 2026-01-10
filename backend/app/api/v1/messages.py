from fastapi import APIRouter, Depends, HTTPException
from typing import List
import json
from app.api import deps
from app.models.message import Message
from app.models.user import User
from app.schemas.message import Message as MessageSchema, MessageCreate
from app.configs.redis import get_redis_connection

router = APIRouter()

@router.get("/", response_model=List[MessageSchema])
async def get_messages(
    current_user: User = Depends(deps.get_current_active_user),
    skip: int = 0,
    limit: int = 50
):
    queryset = Message.filter(receiver=current_user) | Message.filter(sender=current_user)
    return await queryset.order_by("-created_at").offset(skip).limit(limit)

@router.post("/", response_model=MessageSchema)
async def send_message(
    message_in: MessageCreate,
    current_user: User = Depends(deps.get_current_active_user)
):
    receiver = await User.get_or_none(id=message_in.receiver_id)
    if not receiver:
        raise HTTPException(status_code=404, detail="Receiver not found")
    
    message = await Message.create(
        sender=current_user,
        receiver=receiver,
        content=message_in.content
    )
    
    # Notify via Redis Pub/Sub
    redis = await get_redis_connection()
    await redis.publish("personal_messages", json.dumps({
        "type": "new_message",
        "sender_id": str(current_user.id),
        "sender_name": current_user.full_name or current_user.credential_id,
        "receiver_id": str(receiver.id),
        "content": message.content,
        "created_at": str(message.created_at)
    }))
    await redis.close()
    
    return message
