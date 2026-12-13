import "./Home.css";
import React, { useState } from "react";

const conditions = [
  {
    name: "Beta Thalassemia",
    category: "Inherited Blood Disorder",
    description:
      "A genetic condition that affects hemoglobin production and reduces the ability of red blood cells to carry oxygen.",
    icon: "🩸",
  },
  {
    name: "Sickle Cell Anemia",
    category: "Inherited Blood Disorder",
    description:
      "A genetic condition that causes red blood cells to become sickle-shaped, potentially affecting blood flow.",
    icon: "🧬",
  },
  {
    name: "Down Syndrome",
    category: "Chromosomal Condition",
    description:
      "A genetic condition caused by an extra copy of chromosome 21, which can influence development.",
    icon: "🔬",
  },
];

const statistics = [
  { number: "15+", label: "Genetic Conditions", icon: "🧬" },
  { number: "5", label: "Inheritance Types", icon: "🔍" },
  { number: "24/7", label: "Early Screening Guides", icon: "📋" },
  { number: "Verified", label: "Counseling Support", icon: "🩺" },
];

const awareness = [
  {
    icon: "🔬",
    title: "Early Carrier Screening",
    description:
      "Genetic screening can help identify whether a person carries certain inherited conditions and support informed family planning.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Family History Tracking",
    description:
      "Understanding your family health history can help identify inherited risk factors and support informed healthcare decisions.",
  },
  {
    icon: "💙",
    title: "Reduce Stigma",
    description:
      "Knowledge and awareness help remove misconceptions, encourage acceptance, and create supportive communities.",
  },
];

function Home() {
  const [search, setSearch] = useState("");

  const filteredConditions = conditions.filter((condition) =>
    condition.name.toLowerCase().includes(search.toLowerCase())
  );

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* NAVIGATION BAR */}
      <nav className="sticky top-0 z-50 bg-[#0F294A] text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <a href="#home" className="text-xl font-bold tracking-wide">
            🧬 Gene<span className="text-sky-300">Aware</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#home" className="hover:text-sky-300">Home</a>
            <a href="#conditions" className="hover:text-sky-300">Conditions</a>
            <a href="#awareness" className="hover:text-sky-300">Awareness</a>
            <a href="#statistics" className="hover:text-sky-300">Resources</a>
            <a href="#contact" className="hover:text-sky-300">Contact</a>
          </div>

          <button
            onClick={() => scrollTo("conditions")}
            className="rounded-lg bg-sky-400 px-5 py-2 font-semibold text-[#0F294A] hover:bg-sky-300"
          >
            Explore
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="bg-gradient-to-br from-[#0F294A] via-[#164B78] to-[#256B9A] px-6 py-24 text-center text-white"
      >
        <div className="mx-auto max-w-4xl">

          <span className="mb-6 inline-block rounded-full border border-sky-300/40 bg-white/10 px-5 py-2 text-sm text-sky-200">
            Knowledge • Awareness • Prevention
          </span>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">
            Understand Your Genes.
            <br />
            <span className="text-sky-300">
              Protect Your Future.
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-200">
            Discover genetic conditions, understand inheritance patterns,
            and explore the importance of early screening and genetic awareness.
          </p>

          {/* SEARCH BAR */}
          <div className="mx-auto flex max-w-2xl flex-col gap-3 rounded-xl bg-white p-3 shadow-2xl sm:flex-row">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search genetic conditions..."
              className="flex-1 rounded-lg px-4 py-3 text-slate-800 outline-none"
            />

            <button
              onClick={() => scrollTo("conditions")}
              className="rounded-lg bg-[#0F294A] px-8 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Search
            </button>

          </div>

          <p className="mt-5 text-sm text-sky-100">
            Learn about inherited conditions and make informed decisions.
          </p>

        </div>
      </section>

      {/* STATISTICS SECTION */}
      <section id="statistics" className="bg-[#E0F2FE] px-6 py-16">

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {statistics.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-sky-200 bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mb-3 text-4xl">{item.icon}</div>

              <h2 className="text-3xl font-bold text-[#0F294A]">
                {item.number}
              </h2>

              <p className="mt-2 font-medium text-slate-600">
                {item.label}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* FEATURED CONDITIONS */}
      <section id="conditions" className="px-6 py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="mb-3 font-semibold uppercase tracking-widest text-sky-600">
              Explore and Learn
            </p>

            <h2 className="text-3xl font-bold text-[#0F294A] md:text-4xl">
              Featured Genetic Conditions
            </h2>

            <p className="mt-4 text-slate-500">
              Understand common genetic and chromosomal conditions.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {filteredConditions.length > 0 ? (
              filteredConditions.map((condition, index) => (
                <div
                  key={index}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:border-sky-300 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-sky-100 text-4xl">
                    {condition.icon}
                  </div>

                  <span className="text-sm font-semibold text-sky-600">
                    {condition.category}
                  </span>

                  <h3 className="mb-4 mt-2 text-xl font-bold text-[#0F294A]">
                    {condition.name}
                  </h3>

                  <p className="mb-6 leading-relaxed text-slate-600">
                    {condition.description}
                  </p>

                  <button
                    onClick={() =>
                      alert("Detailed information coming soon!")
                    }
                    className="font-semibold text-[#0F294A] hover:text-sky-600"
                  >
                    Learn More →
                  </button>

                </div>
              ))
            ) : (
              <p className="col-span-full py-10 text-center text-slate-500">
                No matching conditions found.
              </p>
            )}

          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() =>
                alert("More genetic conditions will be available soon!")
              }
              className="rounded-lg bg-[#0F294A] px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-blue-800"
            >
              Explore All Diseases →
            </button>
          </div>

        </div>
      </section>

      {/* WHY GENETIC AWARENESS MATTERS */}
      <section id="awareness" className="bg-[#F0F9FF] px-6 py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <p className="mb-3 font-semibold uppercase tracking-widest text-sky-600">
              Awareness for Everyone
            </p>

            <h2 className="text-3xl font-bold text-[#0F294A] md:text-4xl">
              Why Genetic Awareness Matters
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Understanding genetics helps individuals and families make
              informed healthcare decisions.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {awareness.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:shadow-xl"
              >
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-sky-100 text-4xl">
                  {item.icon}
                </div>

                <h3 className="mb-4 text-xl font-bold text-[#0F294A]">
                  {item.title}
                </h3>

                <p className="leading-relaxed text-slate-600">
                  {item.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#0F294A] px-6 pb-8 pt-14 text-white">

        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

          <div>
            <h2 className="mb-4 text-2xl font-bold">
              🧬 Gene<span className="text-sky-300">Aware</span>
            </h2>

            <p className="max-w-sm leading-relaxed text-slate-300">
              Promoting genetic disease awareness through education,
              knowledge, and accessible information for everyone.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold text-sky-300">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-slate-300">
              <a href="#home" className="hover:text-sky-300">Home</a>
              <a href="#conditions" className="hover:text-sky-300">Conditions</a>
              <a href="#awareness" className="hover:text-sky-300">Awareness</a>
              <a href="#statistics" className="hover:text-sky-300">Resources</a>
              <a href="#contact" className="hover:text-sky-300">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold text-sky-300">
              Our Mission
            </h3>

            <p className="leading-relaxed text-slate-300">
              Building a more informed society where everyone understands
              the importance of genetics and inherited health conditions.
            </p>
          </div>

        </div>

        {/* MEDICAL DISCLAIMER */}
        <div className="mx-auto mt-12 max-w-7xl rounded-xl border border-sky-400/30 bg-white/10 p-5">

          <h3 className="mb-2 font-bold text-sky-300">
            ⚕️ Medical Disclaimer
          </h3>

          <p className="text-sm leading-relaxed text-slate-300">
            This portal is intended for educational and awareness purposes
            only. The information provided does not replace professional
            medical advice, genetic counseling, diagnosis, or treatment.
            Please consult a qualified healthcare professional for
            personalized guidance.
          </p>

        </div>

        <div className="mt-8 border-t border-white/20 pt-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} GeneAware. All Rights Reserved.
          <p className="mt-2">Knowledge Today. Healthier Tomorrows.</p>
        </div>

      </footer>

    </div>
  );
}

export default Home;
