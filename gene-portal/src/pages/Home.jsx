
import React from "react";
import {
  Dna,
  Microscope,
  Atom,
  FlaskConical,
  Brain,
  HeartPulse,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Activity,
  Search
} from "lucide-react";

import "./Home.css";

const floatingIcons = [
  { Icon: Dna, className: "icon-one" },
  { Icon: Atom, className: "icon-two" },
  { Icon: Microscope, className: "icon-three" },
  { Icon: FlaskConical, className: "icon-four" },
  { Icon: Brain, className: "icon-five" },
  { Icon: Activity, className: "icon-six" }
];

function Home() {
  return (
    <div className="gene-home">

      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="#home" className="brand">
          <div className="brand-icon">
            <Dna size={27} />
          </div>
          <span>Gene<span className="brand-highlight">Aware</span></span>
        </a>

        <div className="nav-menu">
          <a href="#home" className="active">Home</a>
          <a href="#explore">Explore Genetics</a>
          <a href="#diseases">Diseases</a>
          <a href="#about">About Us</a>
        </div>

        <a href="#explore" className="nav-button">
          Get Started <ArrowRight size={16} />
        </a>
      </nav>

      {/* HERO SECTION */}

      <main id="home" className="hero">

        {/* Decorative floating icons */}

        <div className="floating-icons">
          {floatingIcons.map(({ Icon, className }) => (
            <div className={`floating-icon ${className}`} key={className}>
              <Icon size={25} strokeWidth={1.5} />
            </div>
          ))}
        </div>

        <div className="hero-content">

          <div className="hero-badge">
            <Sparkles size={15} />
            DISCOVER THE WORLD OF GENETICS
          </div>

          <h1>
            Every Gene Has
            <br />
            <span>A Story to Tell.</span>
          </h1>

          <p className="hero-description">
            Explore the fascinating world of DNA, genes and
            inherited conditions. Understand your genetic
            blueprint and discover how genetics shapes life.
          </p>

          <div className="hero-actions">
            <a href="#explore" className="primary-button">
              Explore Genetics
              <ArrowRight size={19} />
            </a>

            <a href="#about" className="secondary-button">
              Discover More
            </a>
          </div>

          <div className="hero-note">
            <span className="note-dot"></span>
            Knowledge today. Awareness for tomorrow.
          </div>

        </div>

        {/* DNA VISUAL */}

        <div className="hero-art">

          <div className="art-glow"></div>

          <div className="dna-orbit orbit-one"></div>
          <div className="dna-orbit orbit-two"></div>

          <div className="dna-main">
            <Dna size={205} strokeWidth={1.1} />
          </div>

          <div className="mini-card card-top">
            <Dna size={19} />
            <span>DNA Structure</span>
          </div>

          <div className="mini-card card-bottom">
            <HeartPulse size={19} />
            <span>Genetic Health</span>
          </div>

          <div className="small-particle particle-one"></div>
          <div className="small-particle particle-two"></div>
          <div className="small-particle particle-three"></div>

        </div>

        <a href="#explore" className="scroll-indicator">
          SCROLL TO EXPLORE
          <ChevronDown size={17} />
        </a>

      </main>

      {/* EXPLORE SECTION */}

      <section id="explore" className="explore-section">

        <div className="section-heading">
          <span>EXPLORE & DISCOVER</span>
          <h2>Get to Know Your Genetics</h2>
          <p>
            Begin your journey into the science that makes
            every individual unique.
          </p>
        </div>

        <div className="explore-grid">

          <div className="explore-card">
            <div className="explore-icon">
              <Dna size={28} />
            </div>
            <h3>Genetics Basics</h3>
            <p>
              Understand DNA, genes, chromosomes and
              the fundamentals of heredity.
            </p>
            <a href="#about">Explore <ArrowRight size={16} /></a>
          </div>

          <div className="explore-card">
            <div className="explore-icon">
              <HeartPulse size={28} />
            </div>
            <h3>Genetic Disorders</h3>
            <p>
              Learn about inherited diseases, their causes
              and associated genetic changes.
            </p>
            <a href="#diseases">Explore <ArrowRight size={16} /></a>
          </div>

          <div className="explore-card">
            <div className="explore-icon">
              <Microscope size={28} />
            </div>
            <h3>Genetic Testing</h3>
            <p>
              Discover genetic screening, diagnostic
              testing and genetic counselling.
            </p>
            <a href="#about">Explore <ArrowRight size={16} /></a>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}

      <section id="about" className="about-section">
        <div className="about-content">
          <span>WHY GENETIC AWARENESS MATTERS</span>
          <h2>
            Understanding Genetics
            <br />
            Can Change Perspectives.
          </h2>
          <p>
            Genetic awareness helps individuals and families
            understand inherited conditions, make informed
            healthcare decisions and appreciate the science
            behind human diversity.
          </p>
        </div>

        <div className="about-symbol">
          <Atom size={110} strokeWidth={1} />
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-brand">
          <Dna size={23} />
          GeneAware
        </div>

        <p>
          Making genetics easier to understand, one gene at a time.
        </p>

        <span>© 2026 GeneAware. Educational awareness platform.</span>
      </footer>

    </div>
  );
}

export default Home;
