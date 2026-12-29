
from fastapi import APIRouter, Query
from app.database import db

router = APIRouter(
    prefix="/api/genetics",
    tags=["Genetic Data"]
)


@router.get("/stats")
def get_statistics():

    return {
        "gene_disease_validity": db["gene_disease_validity"].count_documents({}),
        "evidence_repository": db["evidence_repository"].count_documents({}),
        "curation_activity": db["curation_activity"].count_documents({}),
        "gencc_submissions": db["gencc_submissions"].count_documents({})
    }


@router.get("/genes")
def get_genes(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100)
):

    collection = db["gene_disease_validity"]

    total = collection.count_documents({})

    records = list(
        collection.find({}, {"_id": 0})
        .skip((page - 1) * limit)
        .limit(limit)
    )

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "data": records
    }


@router.get("/variants")
def get_variants(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100)
):

    collection = db["evidence_repository"]

    total = collection.count_documents({})

    records = list(
        collection.find({}, {"_id": 0})
        .skip((page - 1) * limit)
        .limit(limit)
    )

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "data": records
    }


@router.get("/curation")
def get_curation():

    records = list(
        db["curation_activity"]
        .find({}, {"_id": 0})
        .limit(100)
    )

    return {
        "total": db["curation_activity"].count_documents({}),
        "data": records
    }


@router.get("/submissions")
def get_submissions(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100)
):

    collection = db["gencc_submissions"]

    total = collection.count_documents({})

    records = list(
        collection.find({}, {"_id": 0})
        .skip((page - 1) * limit)
        .limit(limit)
    )

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "data": records
    }
