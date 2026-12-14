import warnings
import pandas as pd
from typing import BinaryIO


NUMERIC = ["Rank", "Year", "NA_Sales", "EU_Sales", "JP_Sales", "Other_Sales", "Global_Sales"]
TEXT = ["Name", "Platform", "Genre", "Publisher"]


def read_sales(file):
    try:
        with warnings.catch_warnings():
            warnings.simplefilter("error", pd.errors.ParserWarning)
            df = pd.read_csv(file, dtype={k: "string" for k in TEXT}, index_col=False)
    except pd.errors.ParserWarning as exc:
        raise ValueError("Número de columnas inconsistente.") from exc
    if df.empty or not set(NUMERIC + TEXT).issubset(df.columns):
        raise ValueError("Se requiere el esquema de vgsales.csv y al menos una fila.")
    return df.replace([float("inf"), -float("inf")], float("nan"))


def process_csv(
    file: BinaryIO,
    remove_missing: bool = True,
    remove_duplicates: bool = True,
    validate_types: bool = True
) -> tuple[pd.DataFrame, dict]:

    df = read_sales(file)

    original_rows = len(df)
    original_missing = int(df.isna().sum().sum())
    original_duplicates = int(df.duplicated().sum())

    if validate_types:
        for column in NUMERIC:
            values = pd.to_numeric(df[column], errors="coerce")
            if column in ("Rank", "Year"):
                values = values.where(values.mod(1).eq(0))
            df[column] = values.where(values.between(0, 2147483647))

    if remove_missing:
        df = df.dropna()

    if remove_duplicates:
        df = df.drop_duplicates()

    preview = df.head(10).astype(object)
    preview = preview.where(pd.notna(preview), None)

    return df, {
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

def clean_csv(file, remove_missing=True, remove_duplicates=True, validate_types=True):
    return process_csv(file, remove_missing, remove_duplicates, validate_types)[1]
