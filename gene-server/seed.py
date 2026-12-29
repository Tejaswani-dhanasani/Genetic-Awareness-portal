"""Adds starter data once. Safe to run again: existing items are skipped."""
from app.database import get_database

db = get_database()

def put(collection, key, rows):
    for row in rows:
        db[collection].update_one({key: row[key]}, {"$setOnInsert": row}, upsert=True)

D = [
 ("BRCA1 Breast Cancer","brca","Increased risk of breast & ovarian cancer","BRCA1","Dominant",["breast lump","breast skin change","family history of cancer"],"Regular screening and genetic counselling. A specialist may discuss preventive medicines or surgery."),
 ("Sickle Cell Anemia","sickle","Inherited blood disorder","HBB","Recessive",["tiredness","bone pain","yellow eyes","frequent infections"],"Hydroxyurea, folic acid, vaccines and pain care under a doctor."),
 ("Cystic Fibrosis","cf","Affects lungs and digestive system","CFTR","Recessive",["long-term cough","frequent infections","poor weight gain","salty skin"],"Chest physiotherapy, antibiotics, enzyme supplements and CFTR medicines for some gene changes."),
 ("Thalassemia","","Reduced haemoglobin production","HBB / HBA","Recessive",["tiredness","pale skin","slow growth","yellow eyes"],"Blood transfusions and iron removal medicines when needed."),
 ("Hemophilia A","","Blood does not clot normally","F8","X-linked",["easy bruising","joint swelling","long bleeding"],"Clotting factor replacement or other specialist medicines."),
]
put("diseases", "name", [dict(zip(["name","img","short","gene","type","symptoms","care"], d)) for d in D])

G = [
 ("BRCA1","BRCA1 DNA repair associated","Helps repair damaged DNA",["Hereditary breast and ovarian cancer"],"17","Autosomal dominant"),
 ("HBB","Haemoglobin subunit beta","Makes the beta chain of haemoglobin",["Sickle cell anemia","Beta thalassemia"],"11","Autosomal recessive"),
 ("CFTR","CF transmembrane conductance regulator","Controls salt and water movement across cells",["Cystic fibrosis"],"7","Autosomal recessive"),
 ("F8","Coagulation factor VIII","Helps blood to clot",["Hemophilia A"],"X","X-linked recessive"),
]
put("genes", "symbol", [dict(zip(["symbol","name","function","disorders","chromosome","inheritance"], g)) for g in G])

R = [("MedlinePlus Genetics","https://medlineplus.gov/genetics/","Genetics basics"),
     ("National Sickle Cell Mission","https://sickle.nhm.gov.in","Government programme"),
     ("Orphanet (rare diseases)","https://www.orpha.net","Rare diseases")]
put("resources", "title", [{"title": t, "url": u, "category": c, "summary": ""} for t, u, c in R])
print("Seed complete")
