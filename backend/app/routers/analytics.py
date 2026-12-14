from fastapi import Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models import Dataset, VideoGame
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.analytics_service import analyze_sales, summarize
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

    except ValueError:
        raise HTTPException(
            status_code=400,
            detail="Revisa las columnas y los tipos del CSV."
        )

    finally:
        file.file.close()


@router.get("/summary/{dataset_id}")
def stored_analytics_summary(
    dataset_id: int,
    platform: str | None = None,
    genre: str | None = None,
    year: int | None = None,
    db: Session = Depends(get_db)
):
    dataset = db.get(Dataset, dataset_id)

    if dataset is None:
        raise HTTPException(
            status_code=404,
            detail="Dataset no encontrado."
        )

    games = db.query(VideoGame).filter(
        VideoGame.dataset_id == dataset_id
    ).all()

    if not games:
        raise HTTPException(
            status_code=400,
            detail="El dataset no contiene registros."
        )

    dataframe = pd.DataFrame([
        {
            "Rank": game.rank,
            "Name": game.name,
            "Platform": game.platform,
            "Year": game.year,
            "Genre": game.genre,
            "Publisher": game.publisher,
            "NA_Sales": game.na_sales,
            "EU_Sales": game.eu_sales,
            "JP_Sales": game.jp_sales,
            "Other_Sales": game.other_sales,
            "Global_Sales": game.global_sales
        }
        for game in games
    ])

    result = summarize(dataframe, platform, genre, year)

    return {
        "message": "Análisis realizado desde MySQL.",
        "dataset_id": dataset_id,
        "filename": dataset.filename,
        "data": result
    }