
from app.services.csv_importer import import_all_datasets

if __name__ == "__main__":
    print("Starting genetic CSV data import...")

    try:
        import_all_datasets()
        print("CSV import process completed!")

    except Exception as error:
        print("CSV import failed!")
        print("Error:", error)
