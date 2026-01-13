import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL")
DB_NAME = os.getenv("DB_NAME", "task_manager")

client = AsyncIOMotorClient(MONGODB_URL)
db = client[DB_NAME]
tasks_collection = db["tasks"]
