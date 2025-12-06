import React from "react";
import "./index.css";

export default function Portfolio() {
  return (
    <div className="page">
      {/* HERO SECTION */}
      <header className="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-photo-wrap">
              <img
                src="/photo.jpg"
                alt="Arya"
                className="hero-photo"
                onError={(e) => (e.target.style.display = "none")}
              />
            </div>

            <div>
              <h1 className="hero-title">Arya Karn</h1>
              <p className="hero-subtitle">
                Software Developer · B.Tech CSE (2026)
              </p>

              <div className="hero-tags">
                <span>React</span>
                <span>API Automation</span>
                <span>Machine Learning</span>
              </div>

              <div className="hero-buttons">
                <a
                  href="/files/AryaKarn_Resume_OnePage.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  Download Resume
                </a>
                <a
                  href="https://linkedin.com/in/aryakarn"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/AryaKarn21"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary ghost"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <p className="hero-desc">
            Final-year CSE student at <strong>KIIT</strong> building web apps,
            API test automation and ML models. I like shipping clean UI with
            React, writing reliable backend integrations, and using data to
            improve products.
          </p>
        </div>
      </header>

      {/* MAIN 2-COLUMN GRID */}
      <main className="layout">
        {/* LEFT MAIN COLUMN */}
        <section className="column main-column">
          <article className="card glass">
            <h2 className="section-title">Experience</h2>
            <p className="xp-role">
              API Fellow — <strong>Keploy</strong>
            </p>
            <p className="muted small">May 2025 – Jun 2025</p>
            <ul className="bullets">
              <li>
                Automated <strong>20+ REST APIs</strong> with Keploy, reducing
                manual debugging.
              </li>
              <li>Integrated test generation & coverage into CI pipelines.</li>
              <li>
                Helped improve release confidence by catching regressions early.
              </li>
            </ul>
          </article>

          <article className="card glass">
            <h2 className="section-title">Projects</h2>

            <div className="proj">
              <h3>Parkinson’s Disease Prediction — ML</h3>
              <p className="tech">Python · Pandas · Scikit-learn</p>
              <p>
                End-to-end ML pipeline: data cleaning, feature engineering,
                model training and tuning to classify Parkinson’s disease.
              </p>
            </div>

            <div className="proj">
              <h3>NotesLink — Academic Portal</h3>
              <p className="tech">WordPress · HTML/CSS</p>
              <p>
                NotesLink.in portal for KIIT students to browse and share
                semester-wise notes and question banks.
              </p>
            </div>

            <div className="proj">
              <h3>Weather Forecast App</h3>
              <p className="tech">
                JavaScript · Bootstrap · OpenWeatherMap API
              </p>
              <p>
                Responsive app that displays current weather and 5-day forecast
                with graceful error handling for invalid cities.
              </p>
            </div>
          </article>
        </section>

        {/* RIGHT SIDEBAR COLUMN */}
        <aside className="column side-column">
          <section className="card glass small">
            <h2 className="section-title">Skills</h2>
            <ul className="list">
              <li>
                <strong>Languages:</strong> Java, JavaScript, Python
              </li>
              <li>
                <strong>Frontend:</strong> React, HTML, CSS, Bootstrap
              </li>
              <li>
                <strong>Backend:</strong> Node.js, SQL
              </li>
              <li>
                <strong>Tools:</strong> Git, AWS, Keploy
              </li>
              <li>
                <strong>ML:</strong> Scikit-learn, Pandas
              </li>
            </ul>
          </section>

          <section className="card glass small">
            <h2 className="section-title">Education</h2>
            <p>
              <strong>B.Tech, Computer Science & Engineering</strong>
            </p>
            <p className="muted">KIIT University · 2022–2026</p>
          </section>

          <section className="card glass small">
            <h2 className="section-title">Certifications</h2>
            <ul className="list">
              <li>AWS Cloud Architecting</li>
              <li>Java MasterClass</li>
              <li>React Developer</li>
            </ul>
          </section>

          <section className="card glass small">
            <h2 className="section-title">Achievements</h2>
            <ul className="list">
              <li>Study in India Scholar — MoE India</li>
              <li>ICDCIT Hackathon Finalist</li>
              <li>Y20 Delegate (2023)</li>
            </ul>
          </section>

          <section className="card glass small contact-card">
            <h2 className="section-title">Contact</h2>
            <p className="muted">
              Open to internships & junior developer roles.
            </p>
            <a className="contact-pill" href="mailto:aryakarn20@gmail.com">
              aryakarn20@gmail.com
            </a>
          </section>
        </aside>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Arya Karn</span>
        <span className="footer-muted">
          Built with React · Hosted easily on Vercel/GitHub
        </span>
      </footer>
    </div>
  );
}
