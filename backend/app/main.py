from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from sqlalchemy.exc import SQLAlchemyError
from app.routers import datasets, analytics


app = FastAPI(
    title="DataVision Gaming API",
    description="API para el análisis histórico del mercado de videojuegos.",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8443",
        "http://127.0.0.1:8443"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.exception_handler(SQLAlchemyError)
async def database_error(request, exc):
    return JSONResponse(status_code=503, content={"detail": "MySQL no disponible. Revisa la conexión."})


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