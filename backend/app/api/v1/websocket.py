from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends
from app.realtime.websocket import manager
from app.api import deps
from app.models.user import User
from app.auth.jwt_handler import verify_token

router = APIRouter()

@router.websocket("/ws/{token}")
async def websocket_endpoint(websocket: WebSocket, token: str):
    await websocket.accept() 
    try:
        user_id = verify_token(token)
        if not user_id:
            await websocket.close(code=4001)
            return
        
        user = await User.get_or_none(id=user_id)
        if not user:
            await websocket.close(code=4001)
            return

        await manager.connect(str(user.id), websocket)
        try:
            while True:
                data = await websocket.receive_text()
                # Keep alive logic or message processing
        except WebSocketDisconnect:
            manager.disconnect(str(user.id), websocket)
            await manager.broadcast_online_count()
    except Exception as e:
        print(f"WS Critical Error: {e}")
        try:
            await websocket.close(code=1011)
        except:
            pass
