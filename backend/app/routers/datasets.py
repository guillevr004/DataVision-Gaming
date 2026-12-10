from app.services.cleaning_service import clean_csv
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.dataset_service import analyze_csv
import pandas as pd


router = APIRouter(
    prefix="/datasets",
    tags=["Datasets"]
)


@router.post("/upload")
def upload_dataset(file: UploadFile = File(...)):
    if not file.filename or not file.filename.lower().endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Solo se permiten archivos CSV."
        )

    try:
        result = analyze_csv(file.file)

        return {
            "message": "Dataset importado correctamente.",
            "filename": file.filename,
            "data": result
        }

    except (pd.errors.EmptyDataError, pd.errors.ParserError, UnicodeDecodeError):
        raise HTTPException(
            status_code=400,
            detail="El archivo CSV está vacío o tiene un formato inválido."
        )

    finally:
        file.file.close()


@router.post("/clean")
def clean_dataset(
    file: UploadFile = File(...),
    remove_missing: bool = True,
    remove_duplicates: bool = True,
    validate_types: bool = True
):
    try:
        if not file.filename or not file.filename.lower().endswith(".csv"):
            raise HTTPException(
                status_code=400,
                detail="Solo se permiten archivos CSV."
            )

        result = clean_csv(
            file.file,
            remove_missing=remove_missing,
            remove_duplicates=remove_duplicates,
            validate_types=validate_types
        )

        return {
            "message": "Dataset procesado correctamente.",
            "filename": file.filename,
            "data": result
        }

    except (pd.errors.EmptyDataError, pd.errors.ParserError, UnicodeDecodeError):
        raise HTTPException(
            status_code=400,
            detail="El archivo CSV está vacío o tiene un formato inválido."
        )

    finally:
        file.file.close()