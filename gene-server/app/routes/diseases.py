from fastapi import APIRouter, Depends, HTTPException
from app.models.disease import Disease
from app.services import crud

router = APIRouter(prefix="/api/diseases", tags=["Diseases"])

@router.get("", summary="List, search by name, filter by category")
def all_diseases(q: str = "", category: str = ""):
    return crud.find("diseases", q, ["name"], {"type": category})

@router.get("/{id}", summary="Disease details")
def disease(id: str):
    return crud.one("diseases", id)

@router.post("", status_code=201, summary="Add disease (admin)", dependencies=[Depends(crud.admin)])
def create(body: Disease):
    crud.unique("diseases", "name", body.name)
    return crud.add("diseases", body)

@router.put("/{id}", summary="Update disease (admin)", dependencies=[Depends(crud.admin)])
def update(id: str, body: Disease):
    key = crud.oid(id)
    crud.unique("diseases", "name", body.name, skip=key)
    if not crud.col("diseases").update_one({"_id": key}, {"$set": body.model_dump()}).matched_count:
        raise HTTPException(404, "Not found")
    return crud.one("diseases", id)

@router.delete("/{id}", summary="Delete disease (admin)", dependencies=[Depends(crud.admin)])
def delete(id: str):
    if not crud.col("diseases").delete_one({"_id": crud.oid(id)}).deleted_count:
        raise HTTPException(404, "Not found")
    return {"success": True, "message": "Deleted"}
