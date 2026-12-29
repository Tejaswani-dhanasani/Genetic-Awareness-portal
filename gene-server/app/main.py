import os
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pymongo.errors import PyMongoError
from starlette.exceptions import HTTPException
from app.routes import contact, diseases, genetics, resources
from app.routes.genetic_routes import router
from app.routes.genetic_routes import router as genetic_router

app = FastAPI(
    title="GeneBloom API",
    description="Genetic Awareness Portal",
    version="1.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("FRONTEND_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)
app.include_router(genetic_router)

def fail(code, message):
    return JSONResponse({"success": False, "message": message}, status_code=code)

@app.exception_handler(HTTPException)
def http_error(_: Request, e: HTTPException):
    return fail(e.status_code, e.detail)

@app.exception_handler(RequestValidationError)
def invalid(_: Request, e: RequestValidationError):
    return fail(422, "; ".join(f"{x['loc'][-1]}: {x['msg']}" for x in e.errors()))

@app.exception_handler(PyMongoError)
def db_error(_: Request, e: PyMongoError):
    return fail(503, "Database unavailable")

for module in (diseases, genetics, resources, contact):
    app.include_router(module.router)

@app.get("/")
def home():
    return {
        "message": "Welcome to GeneBloom API!"
    }
