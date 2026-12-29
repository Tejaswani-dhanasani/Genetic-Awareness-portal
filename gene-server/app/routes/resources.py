from fastapi import APIRouter, Depends
from app.models.disease import Resource
from app.services import crud

router = APIRouter(prefix="/api/resources", tags=["Resources"])

@router.get("", summary="List, search or filter by category")
def resources(q: str = "", category: str = ""):
    return crud.find("resources", q, ["title", "summary"], {"category": category})

@router.post("", status_code=201, summary="Add resource (admin)", dependencies=[Depends(crud.admin)])
def create(body: Resource):
    crud.unique("resources", "title", body.title)
    return crud.add("resources", body)
