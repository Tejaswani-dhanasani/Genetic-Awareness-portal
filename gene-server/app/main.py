from fastapi import FastAPI

app = FastAPI(
    title="GeneBloom API",
    description="Genetic Awareness Portal",
    version="1.0"
)

@app.get("/")
def home():
    return {
        "message": "Welcome to GeneBloom API!"
    }