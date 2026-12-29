from fastapi import APIRouter, Depends
from app.models.disease import Enquiry
from app.services import crud

router = APIRouter(prefix="/api/enquiries", tags=["Contact"])

@router.post("", status_code=201, summary="Send an enquiry")
def create(body: Enquiry):
    crud.add("enquiries", body)
    return {"success": True, "message": "Your enquiry has been received"}

@router.get("", summary="Read enquiries (admin)", dependencies=[Depends(crud.admin)])
def enquiries():
    return crud.find("enquiries")
