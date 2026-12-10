from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.analytics_service import analyze_sales
import pandas as pd


router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.post("/summary")
def analytics_summary(file: UploadFile = File(...)):
    try:
        if not file.filename or not file.filename.lower().endswith(".csv"):
            raise HTTPException(
                status_code=400,
                detail="Solo se permiten archivos CSV."
            )

        result = analyze_sales(file.file)

        return {
            "message": "Análisis realizado correctamente.",
            "filename": file.filename,
            "data": result
        }

    except (pd.errors.EmptyDataError, pd.errors.ParserError, UnicodeDecodeError):
        raise HTTPException(
            status_code=400,
            detail="El archivo CSV está vacío o tiene un formato inválido."
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    finally:
        file.file.close()