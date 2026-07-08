"""
Netflix Executive BI Dashboard — Data Processing Pipeline
-----------------------------------------------------------
Purpose:
    Transform the raw Kaggle "Netflix Titles" CSV into a clean,
    analytics-ready JSON dataset that will seed MongoDB.

Design principles:
    1. Never silently drop rows — flag/impute instead, so counts
       stay consistent with what an executive dashboard reports.
    2. Normalize multi-value fields (country, genre, cast, director)
       into arrays so MongoDB aggregation pipelines can $unwind them.
    3. Convert duration into a numeric field split by content type,
       since "90 min" and "2 Seasons" are not comparable as-is.
    4. Derive fields the frontend will need directly (e.g. decade,
       month_added, primary_country) to avoid recomputation later.

Run:
    python clean_netflix_data.py
Input:
    raw/netflix_titles.csv   (place the Kaggle CSV here)
Output:
    processed/netflix_processed.json
    processed/data_quality_report.json
"""

import pandas as pd
import numpy as np
import json
import re
from datetime import datetime
from pathlib import Path

RAW_PATH = Path(__file__).parent / "raw" / "netflix_titles.csv"
OUT_DIR = Path(__file__).parent / "processed"
OUT_DIR.mkdir(exist_ok=True)


def load_data(path: Path) -> pd.DataFrame:
    if not path.exists():
        raise FileNotFoundError(
            f"Expected dataset at {path}. Download 'netflix_titles.csv' "
            f"from Kaggle (Netflix Movies and TV Shows dataset) and place it there."
        )
    df = pd.read_csv(path)
    return df


def split_multi_value(value: str) -> list:
    """Split comma-separated string fields into a clean list of strings."""
    if pd.isna(value) or str(value).strip() == "":
        return []
    return [v.strip() for v in str(value).split(",") if v.strip()]


def parse_duration(row) -> dict:
    """
    Convert raw duration string into structured numeric fields.
    Movies: 'duration_minutes' populated, 'duration_seasons' = None
    TV Shows: 'duration_seasons' populated, 'duration_minutes' = None
    """
    duration_str = str(row.get("duration", "") or "")
    content_type = row.get("type", "")

    minutes, seasons = None, None
    match = re.search(r"(\d+)", duration_str)

    if content_type == "Movie" and match:
        minutes = int(match.group(1))
    elif content_type == "TV Show" and match:
        seasons = int(match.group(1))

    return {"duration_minutes": minutes, "duration_seasons": seasons}


def parse_date_added(date_str):
    """Parse 'date_added' (e.g. 'September 25, 2021') into ISO date + parts."""
    if pd.isna(date_str) or str(date_str).strip() == "":
        return {"date_added_iso": None, "year_added": None, "month_added": None}
    try:
        dt = datetime.strptime(str(date_str).strip(), "%B %d, %Y")
        return {
            "date_added_iso": dt.strftime("%Y-%m-%d"),
            "year_added": dt.year,
            "month_added": dt.strftime("%B"),
        }
    except ValueError:
        return {"date_added_iso": None, "year_added": None, "month_added": None}


def clean_dataframe(df: pd.DataFrame) -> tuple[pd.DataFrame, dict]:
    quality_report = {"total_raw_rows": int(len(df))}

    # --- Missing value handling (impute with explicit placeholders, don't drop) ---
    quality_report["missing_before"] = {
        col: int(df[col].isna().sum()) for col in df.columns
    }

    # --- Known Kaggle dataset defect: a small number of rows have the
    # duration value shifted into the 'rating' column (rating was blank
    # in the source, e.g. "Louis C.K. 2017" -> rating="74 min", duration=NaN).
    # Detect and repair rather than silently propagating bad ratings.
    shifted_mask = df["rating"].astype(str).str.contains(r"\bmin\b", na=False)
    quality_report["shifted_column_rows_fixed"] = int(shifted_mask.sum())
    df.loc[shifted_mask, "duration"] = df.loc[shifted_mask, "rating"]
    df.loc[shifted_mask, "rating"] = np.nan

    df["director"] = df["director"].fillna("Not Specified")
    df["cast"] = df["cast"].fillna("Not Specified")
    df["country"] = df["country"].fillna("Not Specified")
    df["rating"] = df["rating"].fillna("Not Rated")
    df["duration"] = df["duration"].fillna("")
    df["date_added"] = df["date_added"].fillna("")

    # Drop true duplicates only
    before = len(df)
    df = df.drop_duplicates(subset=["title", "type", "release_year", "director"])
    quality_report["duplicates_removed"] = int(before - len(df))

    # --- Structured transformations ---
    df["genres"] = df["listed_in"].apply(split_multi_value)
    df["countries"] = df["country"].apply(split_multi_value)
    df["primary_country"] = df["countries"].apply(
        lambda lst: lst[0] if lst and lst[0] != "Not Specified" else "Not Specified"
    )
    df["directors_list"] = df["director"].apply(split_multi_value)
    df["cast_list"] = df["cast"].apply(split_multi_value)

    duration_parsed = df.apply(parse_duration, axis=1, result_type="expand")
    df = pd.concat([df, duration_parsed], axis=1)

    date_parsed = df["date_added"].apply(parse_date_added).apply(pd.Series)
    df = pd.concat([df, date_parsed], axis=1)

    df["decade"] = (df["release_year"] // 10 * 10).astype("Int64")
    df["year_added"] = df["year_added"].astype("Int64")

    # Final tidy column selection (renamed for API/frontend clarity)
    clean_df = df[[
        "show_id", "type", "title", "directors_list", "cast_list",
        "countries", "primary_country", "date_added_iso", "year_added",
        "month_added", "release_year", "decade", "rating",
        "duration_minutes", "duration_seasons", "genres", "description",
    ]].rename(columns={"show_id": "id"})

    quality_report["total_clean_rows"] = int(len(clean_df))
    return clean_df, quality_report


def export(df: pd.DataFrame, quality_report: dict):
    records = json.loads(df.to_json(orient="records"))
    with open(OUT_DIR / "netflix_processed.json", "w", encoding="utf-8") as f:
        json.dump(records, f, indent=2, ensure_ascii=False)

    with open(OUT_DIR / "data_quality_report.json", "w", encoding="utf-8") as f:
        json.dump(quality_report, f, indent=2)

    print(f"✅ Processed {quality_report['total_clean_rows']} titles")
    print(f"✅ Output: {OUT_DIR / 'netflix_processed.json'}")
    print(f"✅ Quality report: {OUT_DIR / 'data_quality_report.json'}")


if __name__ == "__main__":
    df = load_data(RAW_PATH)
    clean_df, report = clean_dataframe(df)
    export(clean_df, report)
