from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends
from app.realtime.websocket import manager
from app.api import deps
from app.models.user import User
from app.auth.jwt_handler import verify_token

router = APIRouter()

@router.websocket("/ws/{token}")
async def websocket_endpoint(websocket: WebSocket, token: str):
    user_id = verify_token(token)
    if not user_id:
        await websocket.close(code=4001) # Unauthorized
        return
    
    user = await User.get_or_none(id=user_id)
    if not user:
        await websocket.close(code=4001)
        return

    await manager.connect(str(user.id), websocket)
    try:
        while True:
            # We mostly use WS for server-to-client pushing
            # But we can receive pulses or small data here if needed
            data = await websocket.receive_text()
            # Echo or process if necessary
    except WebSocketDisconnect:
        manager.disconnect(str(user.id), websocket)
