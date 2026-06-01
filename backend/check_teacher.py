import asyncio
from tortoise import Tortoise
from app.database.tortoise import TORTOISE_ORM
from app.models.user import User

async def check():
    await Tortoise.init(config=TORTOISE_ORM)
    u = await User.get_or_none(id='e3096c04-4f5d-4d03-aab4-07000422e38b')
    print(f'USER={u.full_name if u else "None"}')
    await Tortoise.close_connections()

if __name__ == "__main__":
    asyncio.run(check())
