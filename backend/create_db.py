import asyncio
import asyncpg
from app.configs.config import settings
from urllib.parse import urlparse

async def create_db():
    print(f"Target Database URL: {settings.DATABASE_URL}")
    u = urlparse(settings.DATABASE_URL)
    
    # We need to connect to 'postgres' db to create a new db
    # Construct base connection parameters
    connect_args = {
        "user": u.username,
        "password": u.password,
        "host": u.hostname,
        "port": u.port,
        "database": "postgres"
    }
    
    if u.hostname != 'localhost' and u.hostname != '127.0.0.1':
         connect_args['ssl'] = 'require'

    dbname = u.path[1:] # remove leading slash
    
    print(f"Connecting to postgres at {u.hostname}...")
    
    try:
        conn = await asyncpg.connect(**connect_args)
        print("Connected to system database.")
        
        exists = await conn.fetchval(f"SELECT 1 FROM pg_database WHERE datname = '{dbname}'")
        if not exists:
            print(f"Creating database {dbname}...")
            await conn.execute(f'CREATE DATABASE {dbname}')
            print(f"Database {dbname} created successfully!")
        else:
            print(f"Database {dbname} already exists.")
            
        await conn.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(create_db())
