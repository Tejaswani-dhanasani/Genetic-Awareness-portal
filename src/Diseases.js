
import React, { useState } from "react";
import "./Diseases.css";

const diseases = [
  {
    name: "Beta Thalassemia",
    inheritance: "Autosomal Recessive",
    gene: "HBB",
    chromosome: "Chromosome 11",
    summary: "An inherited blood disorder that affects hemoglobin production.",
    overview:
      "Beta Thalassemia is an inherited blood disorder in which the body produces reduced or absent beta-globin chains of hemoglobin. Its severity ranges from mild to severe.",
    cause:
      "Usually caused by pathogenic variants in the HBB gene. The condition is inherited in an autosomal recessive pattern.",
    symptoms: [
      "Anemia and fatigue",
      "Pale or yellowish skin",
      "Delayed growth",
      "Enlarged spleen in severe cases",
    ],
    screening: [
      "Complete Blood Count (CBC)",
      "Hemoglobin electrophoresis or HPLC",
      "Molecular genetic testing",
      "Carrier screening",
    ],
  },
  {
    name: "Sickle Cell Anemia",
    inheritance: "Autosomal Recessive",
    gene: "HBB",
    chromosome: "Chromosome 11",
    summary: "A blood disorder that causes red blood cells to become sickle-shaped.",
    overview:
      "Sickle Cell Anemia is an inherited blood condition in which abnormal hemoglobin causes red blood cells to become rigid and sickle-shaped.",
    cause:
      "Caused by specific variants in the HBB gene that produce hemoglobin S. It follows an autosomal recessive inheritance pattern.",
    symptoms: [
      "Episodes of severe pain",
      "Anemia and tiredness",
      "Swelling of hands and feet",
      "Increased risk of infections",
    ],
    screening: [
      "Newborn screening",
      "Hemoglobin electrophoresis",
      "Complete Blood Count",
      "Molecular genetic testing",
    ],
  },
  {
    name: "Cystic Fibrosis",
    inheritance: "Autosomal Recessive",
    gene: "CFTR",
    chromosome: "Chromosome 7",
    summary: "A genetic condition affecting the lungs and digestive system.",
    overview:
      "Cystic Fibrosis is an inherited condition that causes thick, sticky mucus to build up in the lungs and other organs.",
    cause:
      "Caused by pathogenic variants in the CFTR gene, which affects the movement of salt and water across cell membranes.",
    symptoms: [
      "Persistent coughing",
      "Frequent lung infections",
      "Digestive difficulties",
      "Poor weight gain",
    ],
    screening: [
      "Newborn screening",
      "Sweat chloride test",
      "CFTR genetic testing",
      "Carrier screening",
    ],
  },
  {
    name: "Phenylketonuria (PKU)",
    inheritance: "Autosomal Recessive",
    gene: "PAH",
    chromosome: "Chromosome 12",
    summary: "A metabolic disorder that affects the breakdown of phenylalanine.",
    overview:
      "Phenylketonuria is an inherited metabolic condition in which the body cannot properly break down the amino acid phenylalanine.",
    cause:
      "Usually caused by pathogenic variants in the PAH gene, resulting in reduced phenylalanine hydroxylase activity.",
    symptoms: [
      "Developmental difficulties if untreated",
      "Seizures in severe untreated cases",
      "Behavioral difficulties",
      "Neurological complications",
    ],
    screening: [
      "Newborn blood spot screening",
      "Blood phenylalanine measurement",
      "PAH genetic testing",
    ],
  },
  {
    name: "Huntington's Disease",
    inheritance: "Autosomal Dominant",
    gene: "HTT",
    chromosome: "Chromosome 4",
    summary: "An inherited neurological disorder affecting movement and thinking.",
    overview:
      "Huntington's Disease is a progressive genetic disorder that affects the brain, causing changes in movement, behavior, and cognitive abilities.",
    cause:
      "Caused by an expanded CAG repeat sequence in the HTT gene. It follows an autosomal dominant inheritance pattern.",
    symptoms: [
      "Involuntary movements",
      "Changes in coordination",
      "Cognitive difficulties",
      "Behavioral and mood changes",
    ],
    screening: [
      "Genetic counseling",
      "HTT CAG repeat testing",
      "Neurological assessment",
    ],
  },
  {
    name: "Marfan Syndrome",
    inheritance: "Autosomal Dominant",
    gene: "FBN1",
    chromosome: "Chromosome 15",
    summary: "A connective tissue disorder affecting the skeleton, eyes, and heart.",
    overview:
      "Marfan Syndrome is an inherited connective tissue condition that can affect several body systems, particularly the skeleton, eyes, and cardiovascular system.",
    cause:
      "Usually caused by pathogenic variants in the FBN1 gene, which provides instructions for making fibrillin-1.",
    symptoms: [
      "Long arms, legs, and fingers",
      "Flexible joints",
      "Vision problems",
      "Aortic enlargement",
    ],
    screening: [
      "Clinical examination",
      "Echocardiography",
      "Eye examination",
      "FBN1 genetic testing",
    ],
  },
  {
    name: "Achondroplasia",
    inheritance: "Autosomal Dominant",
    gene: "FGFR3",
    chromosome: "Chromosome 4",
    summary: "A genetic skeletal condition affecting bone growth and height.",
    overview:
      "Achondroplasia is a genetic skeletal disorder that affects the development of long bones and results in disproportionate short stature.",
    cause:
      "Usually caused by a specific gain-of-function variant in the FGFR3 gene. Many cases arise from a new genetic variant.",
    symptoms: [
      "Short stature",
      "Shortened upper arms and thighs",
      "Larger head size",
      "Characteristic skeletal features",
    ],
    screening: [
      "Prenatal ultrasound",
      "Clinical examination",
      "FGFR3 genetic testing",
    ],
  },
  {
    name: "Hemophilia A",
    inheritance: "X-Linked",
    gene: "F8",
    chromosome: "X Chromosome",
    summary: "An inherited bleeding disorder caused by reduced clotting factor VIII.",
    overview:
      "Hemophilia A is a genetic bleeding disorder in which blood does not clot properly because clotting factor VIII is reduced or absent.",
    cause:
      "Caused by pathogenic variants in the F8 gene located on the X chromosome.",
    symptoms: [
      "Prolonged bleeding",
      "Easy bruising",
      "Joint bleeding",
      "Muscle bleeding",
    ],
    screening: [
      "Clotting factor VIII activity test",
      "Activated Partial Thromboplastin Time (aPTT)",
      "F8 genetic testing",
    ],
  },
  {
    name: "Duchenne Muscular Dystrophy",
    inheritance: "X-Linked",
    gene: "DMD",
    chromosome: "X Chromosome",
    summary: "A genetic disorder causing progressive muscle weakness.",
    overview:
      "Duchenne Muscular Dystrophy is a genetic condition characterized by progressive muscle degeneration and weakness, usually beginning in childhood.",
    cause:
      "Caused by pathogenic variants in the DMD gene, resulting in little or no functional dystrophin protein.",
    symptoms: [
      "Delayed motor development",
      "Difficulty walking",
      "Frequent falls",
      "Progressive muscle weakness",
    ],
    screening: [
      "Creatine kinase blood test",
      "DMD genetic testing",
      "Neuromuscular assessment",
    ],
  },
  {
    name: "Down Syndrome",
    inheritance: "Chromosomal",
    gene: "Extra chromosome 21 material",
    chromosome: "Chromosome 21",
    summary: "A chromosomal condition involving extra genetic material from chromosome 21.",
    overview:
      "Down Syndrome is a chromosomal condition caused by the presence of extra chromosome 21 material. It can influence physical development and learning.",
    cause:
      "Most commonly caused by trisomy 21. Other forms include translocation Down syndrome and mosaic Down syndrome.",
    symptoms: [
      "Characteristic facial features",
      "Variable developmental delays",
      "Low muscle tone",
      "Possible congenital heart conditions",
    ],
    screening: [
      "Prenatal screening tests",
      "Cell-free DNA screening",
      "Diagnostic chromosome analysis",
      "Karyotyping",
    ],
  },
  {
    name: "Turner Syndrome",
    inheritance: "Chromosomal",
    gene: "Missing or altered X chromosome material",
    chromosome: "X Chromosome",
    summary: "A chromosomal condition affecting females with complete or partial absence of one X chromosome.",
    overview:
      "Turner Syndrome is a chromosomal condition in which one X chromosome is completely or partially missing in some or all cells.",
    cause:
      "Caused by complete or partial monosomy X or other structural changes involving the X chromosome.",
    symptoms: [
      "Short stature",
      "Delayed puberty",
      "Ovarian insufficiency",
      "Possible heart or kidney abnormalities",
    ],
    screening: [
      "Prenatal chromosome screening",
      "Karyotyping",
      "Chromosomal microarray when indicated",
      "Clinical assessment",
    ],
  },
];

const filters = [
  "All",
  "Autosomal Recessive",
  "Autosomal Dominant",
  "X-Linked",
  "Chromosomal",
];

function Diseases() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedDisease, setSelectedDisease] = useState(null);

  const filteredDiseases = diseases.filter((disease) => {
    const matchesFilter =
      activeFilter === "All" ||
      disease.inheritance === activeFilter;

    const keyword = search.toLowerCase();

    const matchesSearch =
      disease.name.toLowerCase().includes(keyword) ||
      disease.inheritance.toLowerCase().includes(keyword) ||
      disease.gene.toLowerCase().includes(keyword) ||
      disease.chromosome.toLowerCase().includes(keyword) ||
      disease.summary.toLowerCase().includes(keyword);

    return matchesFilter && matchesSearch;
  });

  const resetFilters = () => {
    setSearch("");
    setActiveFilter("All");
  };

  return (
    <div className="diseases-page">

      {/* HEADER */}
      <header className="disease-header">
        <div className="disease-nav">
          <a href="/" className="disease-logo">
            🧬 Gene<span>Aware</span>
          </a>

          <nav>
            <a href="/">Home</a>
            <a href="/diseases" className="active">
              Diseases
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="disease-hero">
        <div className="disease-hero-content">
          <span className="disease-label">
            GENETIC DISEASE ENCYCLOPEDIA
          </span>

          <h1>
            Explore Genetic
            <br />
            <span>Conditions & Disorders</span>
          </h1>

          <p>
            Discover genetic conditions, understand inheritance
            patterns, and learn about associated genes and screening.
          </p>

          <div className="disease-search">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search by disease, gene, chromosome or keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button onClick={() => setSearch("")}>
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      {/* FILTERS */}
      <section className="disease-main">

        <div className="filter-section">
          <h3>Filter by Inheritance Pattern</h3>

          <div className="filter-pills">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-pill ${
                  activeFilter === filter ? "selected" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* RESULTS HEADER */}
        <div className="results-heading">
          <div>
            <h2>Genetic Conditions</h2>
            <p>
              Explore conditions and their genetic characteristics.
            </p>
          </div>

          <span className="results-count">
            {filteredDiseases.length} Conditions Found
          </span>
        </div>

        {/* DISEASE CARDS */}
        {filteredDiseases.length > 0 ? (
          <div className="disease-grid">

            {filteredDiseases.map((disease) => (
              <article
                key={disease.name}
                className="disease-card"
                onClick={() => setSelectedDisease(disease)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedDisease(disease);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details about ${disease.name}`}
              >
                <span className="inheritance-badge">
                  {disease.inheritance}
                </span>

                <h3>{disease.name}</h3>

                <p className="disease-summary">
                  {disease.summary}
                </p>

                <div className="gene-info">
                  <span>🧬 Gene / Chromosome</span>
                  <strong>{disease.gene}</strong>
                  <small>{disease.chromosome}</small>
                </div>

                <div className="card-link">
                  View Details →
                </div>
              </article>
            ))}

          </div>
        ) : (

          /* EMPTY STATE */
          <div className="empty-state">
            <div className="empty-icon">🔎</div>

            <h2>No Conditions Found</h2>

            <p>
              We couldn't find any genetic conditions matching your
              search. Try another keyword or reset your filters.
            </p>

            <button
              className="reset-button"
              onClick={resetFilters}
            >
              Reset Filters
            </button>
          </div>
        )}

      </section>

      {/* DISEASE DETAILS MODAL */}
      {selectedDisease && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedDisease(null)}
        >
          <div
            className="disease-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedDisease(null)}
              aria-label="Close details"
            >
              ✕
            </button>

            <span className="inheritance-badge">
              {selectedDisease.inheritance}
            </span>

            <h2 id="modal-title">{selectedDisease.name}</h2>

            <p className="modal-gene">
              Gene: {selectedDisease.gene} | {selectedDisease.chromosome}
            </p>

            <div className="detail-box">
              <h3>📘 Overview</h3>
              <p>{selectedDisease.overview}</p>
            </div>

            <div className="detail-box">
              <h3>🧬 Genetic Cause</h3>
              <p>{selectedDisease.cause}</p>
            </div>

            <div className="detail-box">
              <h3>🩺 Key Symptoms</h3>
              <ul>
                {selectedDisease.symptoms.map((symptom, index) => (
                  <li key={index}>{symptom}</li>
                ))}
              </ul>
            </div>

            <div className="detail-box">
              <h3>🔬 Screening Tests</h3>
              <ul>
                {selectedDisease.screening.map((test, index) => (
                  <li key={index}>{test}</li>
                ))}
              </ul>
            </div>

            <p className="modal-disclaimer">
              Educational information only. Screening tests do not
              always establish a diagnosis. Consult a qualified
              healthcare professional or genetic counselor for
              individual guidance.
            </p>

            <button
              className="modal-done"
              onClick={() => setSelectedDisease(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="disease-footer">
        <h3>🧬 GeneAware</h3>
        <p>
          Promoting genetic awareness through accessible education
          and scientific knowledge.
        </p>
        <p className="copyright">
          © {new Date().getFullYear()} GeneAware. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default Diseases;
