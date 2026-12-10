from fastapi import FastAPI
from app.routers import datasets, analytics


app = FastAPI(
    title="DataVision Gaming API",
    description="API para el análisis histórico del mercado de videojuegos.",
    version="1.0.0"
)

app.include_router(datasets.router)
app.include_router(analytics.router)


@app.get("/")
def root():
    return {
        "message": "Welcome to DataVision Gaming API",
        "status": "online",
        "version": "1.0.0"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }