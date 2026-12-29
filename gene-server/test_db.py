
from app.database import check_connection

try:
    check_connection()
    print("MongoDB Atlas connected successfully!")
except Exception as error:
    print("Database connection failed:", error)
