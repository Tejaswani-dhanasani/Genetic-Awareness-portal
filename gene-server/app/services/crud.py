import os, re, secrets
from datetime import datetime, timezone
from bson import ObjectId
from fastapi import Header, HTTPException
from app.database import get_database

def admin(x_api_key: str = Header(default="")):
    key = os.getenv("ADMIN_API_KEY", "")
    if not key or not secrets.compare_digest(x_api_key.encode(), key.encode()):
        raise HTTPException(401, "Admin key missing or wrong")

def col(name):
    return get_database()[name]

def out(doc):
    doc["id"] = str(doc.pop("_id"))
    return doc

def oid(value):
    if not ObjectId.is_valid(value):
        raise HTTPException(400, "Invalid id")
    return ObjectId(value)

def find(name, q="", fields=(), exact=None):
    query = {k: v for k, v in (exact or {}).items() if v}
    if q:
        query["$or"] = [{f: {"$regex": re.escape(q), "$options": "i"}} for f in fields]
    return {"success": True, "data": [out(d) for d in col(name).find(query)]}

def one(name, id):
    doc = col(name).find_one({"_id": oid(id)})
    if not doc:
        raise HTTPException(404, "Not found")
    return {"success": True, "data": out(doc)}

def unique(name, key, value, skip=None):
    query = {key: {"$regex": f"^{re.escape(value)}$", "$options": "i"}}
    if skip:
        query["_id"] = {"$ne": skip}
    if col(name).find_one(query):
        raise HTTPException(409, f"{value} already exists")

def add(name, model):
    doc = model.model_dump(mode="json")
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    col(name).insert_one(doc)
    return {"success": True, "data": out(doc)}
