
import pandas as pd
from pathlib import Path
from app.database import db

BASE_DIR = Path(__file__).resolve().parents[2]
DATA_DIR = BASE_DIR / "data"

DATASETS = {
    "erepo-tabbed.csv": {
        "collection": "evidence_repository",
        "separator": "\t",
        "skiprows": 0
    },
    "Clingen-Gene-Disease-Summary-2026-12-11.csv": {
        "collection": "gene_disease_validity",
        "separator": ",",
        "skiprows": 4
    },
    "Clingen-Curation-Activity-Summary-Report-2026-12-11.csv": {
        "collection": "curation_activity",
        "separator": ",",
        "skiprows": 3
    },
    "gencc-submissions.csv": {
        "collection": "gencc_submissions",
        "separator": ",",
        "skiprows": 0
    }
}

def import_all_datasets():

    for filename, config in DATASETS.items():

        file_path = DATA_DIR / filename

        if not file_path.exists():
            print(f"File not found: {filename}")
            continue

        print(f"\nImporting: {filename}")

        df = pd.read_csv(
            file_path,
            sep=config["separator"],
            skiprows=config["skiprows"],
            dtype=str,
            keep_default_na=False,
            encoding="utf-8-sig"
        )

        df.columns = [
            str(column).strip()
            for column in df.columns
        ]

        records = df.to_dict(orient="records")

        collection = db[config["collection"]]

        if records:
            collection.delete_many({})
            collection.insert_many(records)

        print(f"Collection: {config['collection']}")
        print(f"Imported records: {len(records)}")

    print("\nAll datasets imported!")

if __name__ == "__main__":
    import_all_datasets()
