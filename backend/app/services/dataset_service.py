import pandas as pd
from .cleaning_service import read_sales
from typing import BinaryIO


def analyze_csv(file: BinaryIO) -> dict:
    df = read_sales(file)

    preview = df.head(10).astype(object)
    preview = preview.where(pd.notna(preview), None)

    return {
        "rows": len(df),
        "columns": len(df.columns),
        "column_names": df.columns.tolist(),
        "missing_values": int(df.isna().sum().sum()),
        "duplicate_rows": int(df.duplicated().sum()),
        "data_types": {
            column: str(dtype)
            for column, dtype in df.dtypes.items()
        },
        "preview": preview.to_dict(orient="records")
    }