
import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
DATABASE_NAME = os.getenv("DATABASE_NAME", "geneaware")

if not MONGO_URI:
    raise ValueError("MONGO_URI is missing from .env file")

client = MongoClient(
    MONGO_URI,
    serverSelectionTimeoutMS=10000
)

db = client[DATABASE_NAME]


def get_database():
    return db


def check_connection():
    client.admin.command("ping")
    return True
