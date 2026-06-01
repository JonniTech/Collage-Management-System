
import asyncio
import websockets
from app.auth.jwt_handler import create_access_token

async def test_connection():
    # 1. Generate a valid token for a fake user ID (e.g., matching a seeded user or just a UUID)
    # We'll use a known UUID if possible, or just a random one. 
    # The verify_token only checks signature, then `User.get` checks DB.
    # Let's assume we need a valid user.
    # For now, let's just use the token generation to test the handshake first.
    token = create_access_token(subject="00000000-0000-0000-0000-000000000000") 
    
    uri = f"ws://localhost:8000/api/v1/ws/{token}"
    print(f"Attempting to connect to: {uri}")
    
    try:
        async with websockets.connect(uri) as websocket:
            print("Successfully connected!")
            await websocket.send("Hello")
            response = await websocket.recv()
            print(f"Received: {response}")
    except Exception as e:
        print(f"Connection failed: {e}")

if __name__ == "__main__":
    asyncio.run(test_connection())
