from typing import Dict, List
from fastapi import WebSocket
import json

class ConnectionManager:
    def __init__(self):
        # active_connections[user_id] = list of WebSockets (allowing multi-device login)
        self.active_connections: Dict[str, List[WebSocket]] = {}

    async def connect(self, user_id: str, websocket: WebSocket):
        if user_id not in self.active_connections:
            self.active_connections[user_id] = []
        self.active_connections[user_id].append(websocket)
        
        # Broadcast user count update
        await self.broadcast_online_count()

    def disconnect(self, user_id: str, websocket: WebSocket):
        if user_id in self.active_connections:
            if websocket in self.active_connections[user_id]:
                self.active_connections[user_id].remove(websocket)
            if not self.active_connections[user_id]:
                del self.active_connections[user_id]
                
        # Broadcast user count update (need to be async, but disconnect is sync? 
        # usually disconnect is called from valid async context or we need to schedule it)
        # Fastapi websocket disconnect is usually handled in the endpoint loop.
        
    async def broadcast_online_count(self):
        count = len(self.active_connections)
        message = json.dumps({"type": "online_count", "count": count})
        await self.broadcast(message)

    async def send_personal_message(self, message: str, user_id: str):
        if user_id in self.active_connections:
            for connection in self.active_connections[user_id]:
                await connection.send_text(message)

    async def broadcast(self, message: str):
        # Create list of invalid connections to remove
        params_to_remove = []
        
        for user_id in self.active_connections:
            for connection in self.active_connections[user_id]:
                try:
                    await connection.send_text(message)
                except Exception:
                    # Connection might be dead
                    pass


manager = ConnectionManager()
