import pandas as pd
from typing import BinaryIO


def clean_csv(
    file: BinaryIO,
    remove_missing: bool = True,
    remove_duplicates: bool = True,
    validate_types: bool = True
) -> dict:

    df = pd.read_csv(file)

    original_rows = len(df)
    original_missing = int(df.isna().sum().sum())
    original_duplicates = int(df.duplicated().sum())

    if validate_types:
        numeric_columns = [
            "Rank",
            "Year",
            "NA_Sales",
            "EU_Sales",
            "JP_Sales",
            "Other_Sales",
            "Global_Sales"
        ]

        for column in numeric_columns:
            if column in df.columns:
                df[column] = pd.to_numeric(
                    df[column],
                    errors="coerce"
                )

    if remove_missing:
        df = df.dropna()

    if remove_duplicates:
        df = df.drop_duplicates()

    preview = df.head(10).astype(object)
    preview = preview.where(pd.notna(preview), None)

    return {
        "before": {
            "rows": original_rows,
            "missing_values": original_missing,
            "duplicate_rows": original_duplicates
        },
        "after": {
            "rows": len(df),
            "missing_values": int(df.isna().sum().sum()),
            "duplicate_rows": int(df.duplicated().sum())
        },
        "rows_removed": original_rows - len(df),
        "preview": preview.to_dict(orient="records")
    }