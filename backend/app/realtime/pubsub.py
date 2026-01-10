import asyncio
import json
from app.configs.redis import get_redis_connection
from app.realtime.websocket import manager

async def redis_pubsub_listener():
    """
    Listens to Redis channels and forwards messages to the appropriate WebSocket connections.
    Includes retry logic if Redis is unavailable.
    """
    retry_delay = 5
    while True:
        redis = None
        pubsub = None
        try:
            redis = await get_redis_connection()
            # Simple ping to check if redis is actually reachable
            await redis.ping()
            
            pubsub = redis.pubsub()
            await pubsub.subscribe("campus_notifications", "personal_messages")
            print("Successfully subscribed to Redis Pub/Sub channels.")

            while True:
                message = await pubsub.get_message(ignore_subscribe_messages=True)
                if message:
                    try:
                        data = json.loads(message["data"])
                        channel = message["channel"]
                        if channel == b"campus_notifications" or channel == "campus_notifications":
                            await manager.broadcast(json.dumps(data))
                        elif channel == b"personal_messages" or channel == "personal_messages":
                            target_user_id = data.get("receiver_id")
                            if target_user_id:
                                await manager.send_personal_message(json.dumps(data), target_user_id)
                    except (json.JSONDecodeError, TypeError) as e:
                        print(f"Error decoding Pub/Sub message: {e}")
                
                await asyncio.sleep(0.1)  # slightly more relaxed sleep
        except Exception as e:
            print(f"Redis Pub/Sub Error: {e}. Retrying in {retry_delay}s...")
            if pubsub:
                try:
                    await pubsub.unsubscribe()
                except:
                    pass
            if redis:
                await redis.close()
            await asyncio.sleep(retry_delay)
            # Optional: increase retry delay exponentially
            retry_delay = min(retry_delay * 2, 60)
        else:
            # If the loop breaks cleanly (unlikely), reset delay
            retry_delay = 5
