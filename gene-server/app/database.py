
from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI")
DATABASE_NAME = os.getenv("DATABASE_NAME")

client = None
db = None


def connect_db():
    global client, db

    try:
        client = MongoClient(
            MONGODB_URI,
            serverSelectionTimeoutMS=5000
        )

        # Check MongoDB connection
        client.admin.command("ping")

        db = client[DATABASE_NAME]

        print("MongoDB connected successfully!")
        print(f"Database: {DATABASE_NAME}")

    except Exception as error:
        print("MongoDB connection failed:", error)
        raise


def close_db():
    global client

    if client:
        client.close()
        print("MongoDB connection closed.")
