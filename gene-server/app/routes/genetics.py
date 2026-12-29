from fastapi import APIRouter, Depends
from app.models.disease import Gene
from app.services import crud

router = APIRouter(prefix="/api/genes", tags=["Genes"])

@router.get("", summary="List genes or search by symbol/name")
def genes(q: str = ""):
    return crud.find("genes", q, ["symbol", "name"])

@router.post("", status_code=201, summary="Add gene (admin)", dependencies=[Depends(crud.admin)])
def create(body: Gene):
    crud.unique("genes", "symbol", body.symbol)
    return crud.add("genes", body)
