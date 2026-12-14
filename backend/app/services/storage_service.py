import pandas as pd
from sqlalchemy.orm import Session
from app.models import Dataset, VideoGame


def save_dataset(
    db: Session,
    filename: str,
    dataframe: pd.DataFrame
):
    try:
        dataset = Dataset(
            filename=filename,
            total_rows=len(dataframe)
        )

        db.add(dataset)
        db.flush()

        dataset_id = dataset.id

        column_mapping = {
            "Rank": "rank",
            "Name": "name",
            "Platform": "platform",
            "Year": "year",
            "Genre": "genre",
            "Publisher": "publisher",
            "NA_Sales": "na_sales",
            "EU_Sales": "eu_sales",
            "JP_Sales": "jp_sales",
            "Other_Sales": "other_sales",
            "Global_Sales": "global_sales"
        }

        records = dataframe[list(column_mapping)].rename(
            columns=column_mapping
        )

        records = records.astype(object).where(
            pd.notna(records), None
        )

        games = records.to_dict(orient="records")

        for game in games:
            game["dataset_id"] = dataset_id

            for field in ("rank", "year"):
                if game[field] is not None:
                    game[field] = int(game[field])

        db.bulk_insert_mappings(VideoGame, games)
        db.commit()

        return {
            "dataset_id": dataset_id,
            "filename": filename,
            "total_rows": len(games)
        }

    except Exception:
        db.rollback()
        raise