import pandas as pd
from typing import BinaryIO


def analyze_sales(file: BinaryIO) -> dict:
    df = pd.read_csv(file)

    required_columns = [
        "Name",
        "Platform",
        "Year",
        "Genre",
        "Publisher",
        "NA_Sales",
        "EU_Sales",
        "JP_Sales",
        "Other_Sales",
        "Global_Sales"
    ]

    missing_columns = [
        column for column in required_columns
        if column not in df.columns
    ]

    if missing_columns:
        raise ValueError(
            f"Columnas faltantes: {', '.join(missing_columns)}"
        )

    numeric_columns = [
        "Year",
        "NA_Sales",
        "EU_Sales",
        "JP_Sales",
        "Other_Sales",
        "Global_Sales"
    ]

    for column in numeric_columns:
        df[column] = pd.to_numeric(
            df[column],
            errors="coerce"
        )

    df = df.dropna(subset=required_columns)
    df = df.drop_duplicates()

    return summarize(df)


def summarize(df, platform=None, genre=None, year=None):
    options = {}
    for key, col in (("platform", "Platform"), ("genre", "Genre"), ("year", "Year")):
        options[key] = [str(int(v)) if key == "year" else str(v)
                        for v in sorted(df[col].dropna().unique())]
    for col, value in (("Platform", platform), ("Genre", genre), ("Year", year)):
        if value is not None:
            df = df[df[col] == value]

    sales_by_platform = (
        df.groupby("Platform")["Global_Sales"]
        .sum()
        .sort_values(ascending=False)
        .round(2)
    )

    sales_by_genre = (
        df.groupby("Genre")["Global_Sales"]
        .sum()
        .sort_values(ascending=False)
        .round(2)
    )

    sales_by_year = (
        df.groupby("Year")["Global_Sales"]
        .sum()
        .sort_index()
        .round(2)
    )

    top_games = (
        df.groupby("Name")["Global_Sales"]
        .sum()
        .nlargest(10)
        .round(2)
    )

    top_publishers = (
        df.groupby("Publisher")["Global_Sales"]
        .sum()
        .nlargest(10)
        .round(2)
    )

    return {
        "options": options,
        "summary": {
            "total_records": len(df),
            "total_games": int(df["Name"].nunique()),
            "total_platforms": int(df["Platform"].nunique()),
            "total_genres": int(df["Genre"].nunique()),
            "total_publishers": int(df["Publisher"].nunique()),
            "global_sales": round(float(df["Global_Sales"].sum()), 2)
        },
        "regional_sales": {
            "North America": round(float(df["NA_Sales"].sum()), 2),
            "Europe": round(float(df["EU_Sales"].sum()), 2),
            "Japan": round(float(df["JP_Sales"].sum()), 2),
            "Other": round(float(df["Other_Sales"].sum()), 2)
        },
        "sales_by_platform": sales_by_platform.to_dict(),
        "sales_by_genre": sales_by_genre.to_dict(),
        "sales_by_year": {
            str(int(year)): float(sales)
            for year, sales in sales_by_year.items()
        },
        "top_games": top_games.to_dict(),
        "top_publishers": top_publishers.to_dict()
    }