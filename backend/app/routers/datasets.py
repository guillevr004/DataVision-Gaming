from app.models import Dataset
from fastapi import Depends
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from app.core.database import get_db
from app.services.storage_service import save_dataset
from app.services.cleaning_service import clean_csv, process_csv, NUMERIC
from pathlib import Path
from fastapi.responses import FileResponse
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.dataset_service import analyze_csv
import pandas as pd


router = APIRouter(
    prefix="/datasets",
    tags=["Datasets"]
)


@router.get("/sample")
def sample():
    path = Path(__file__).resolve().parents[2] / "data" / "vgsales.csv"
    if not path.is_file():
        raise HTTPException(404, "Falta backend/data/vgsales.csv.")
    return FileResponse(path, media_type="text/csv", filename=path.name)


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

    except ValueError:
        raise HTTPException(
            status_code=400,
            detail="CSV inválido. Usa UTF-8, comas y las 11 columnas de vgsales.csv."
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

    except ValueError:
        raise HTTPException(
            status_code=400,
            detail="CSV inválido. Usa UTF-8, comas y las 11 columnas de vgsales.csv."
        )

    finally:
        file.file.close()


@router.post("/save")
def store_dataset(
    file: UploadFile = File(...),
    remove_missing: bool = True,
    remove_duplicates: bool = True,
    validate_types: bool = True,
    db: Session = Depends(get_db)
):
    try:
        if not file.filename or not file.filename.lower().endswith(".csv"):
            raise HTTPException(
                status_code=400,
                detail="Solo se permiten archivos CSV."
            )

        dataframe, _ = process_csv(file.file, remove_missing, remove_duplicates, validate_types)
        if dataframe[["Name", "Platform"]].isna().any().any():
            raise HTTPException(400, "Nombre y plataforma son obligatorios. Activa eliminar faltantes.")
        for column in NUMERIC:
            values = pd.to_numeric(dataframe[column].dropna(), errors="raise")
            if not values.between(0, 2147483647).all() or (
                column in ("Year", "Rank") and values.mod(1).any()
            ):
                raise HTTPException(400, "Revisa los valores numéricos o activa la validación.")

        if dataframe.empty:
            raise HTTPException(
                status_code=400,
                detail="El dataset no contiene registros válidos."
            )

        result = save_dataset(
            db,
            file.filename,
            dataframe
        )

        return {
            "message": "Dataset almacenado correctamente.",
            "data": result
        }

    except (ValueError, KeyError, OverflowError):
        raise HTTPException(
            status_code=400,
            detail="El dataset tiene un formato inválido."
        )

    except SQLAlchemyError:
        raise HTTPException(
            status_code=500,
            detail="Error al almacenar el dataset."
        )

    finally:
        file.file.close()


@router.get("/")
def list_datasets(db: Session = Depends(get_db)):
    datasets = db.query(Dataset).order_by(
        Dataset.id.desc()
    ).all()

    return {
        "total_datasets": len(datasets),
        "datasets": [
            {
                "id": dataset.id,
                "filename": dataset.filename,
                "total_rows": dataset.total_rows,
                "created_at": dataset.created_at
            }
            for dataset in datasets
        ]
    }