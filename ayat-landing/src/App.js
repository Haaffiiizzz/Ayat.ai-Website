import React from "react";
import "./App.css";

function App() {
  const year = new Date().getFullYear();
  const screenshots = [
    "/screens1.jpeg",
    "/screens2.png",
    "/screens3.jpeg",
    "/screens4.jpeg",
  ];
  return (
    <div className="App">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="Ayat.ai home">
            <img src="/logo.png" alt="Ayat.ai logo" className="brand-logo" />
            <span className="brand-name">Ayat.ai</span>
          </a>
          <nav className="header-cta" aria-label="Store links">
            <a
              href="https://play.google.com/store"
              className="store-btn"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
              />
            </a>
            <a
              href="https://www.apple.com/app-store/"
              className="store-btn"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="Download on the App Store"
              />
            </a>
          </nav>
        </div>
      </header>

      <main id="home">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-inner">
            <h1 className="hero-title">Find any verse by speaking or typing</h1>
            <p className="hero-subtitle">
              Say a few words from a verse or paste some text. Ayat.ai
              recognizes your recitation and takes you to the exact Surah and
              Ayah — fast and accurate.
            </p>
            <div className="buttons">
              <a
                href="https://play.google.com/store"
                className="store-btn"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                />
              </a>
              <a
                href="https://www.apple.com/app-store/"
                className="store-btn"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="Download on the App Store"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="features">
          <div className="container">
            <h2 className="section-title">What you can do</h2>
            <ul className="features-grid" role="list">
              <li className="feature-card">
                <div className="feature-icon" aria-hidden>🤳</div>
                <h3>Recitation recognition</h3>
                <p>Say part of a verse — Ayat.ai finds its exact place.</p>
              </li>
              <li className="feature-card">
                <div className="feature-icon" aria-hidden>🔎</div>
                <h3>Search by meaning</h3>
                <p>Ask in Arabic or English and get relevant verses instantly.</p>
              </li>
              <li className="feature-card">
                <div className="feature-icon" aria-hidden>🌍</div>
                <h3>Read your way</h3>
                <p>Accurate translations and clear transliteration for easy reading.</p>
              </li>
              <li className="feature-card">
                <div className="feature-icon" aria-hidden>⚡</div>
                <h3>Fast and private</h3>
                <p>Built for speed with a clean, distraction‑free experience.</p>
              </li>
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section className="how">
          <div className="container">
            <h2 className="section-title">How it works</h2>
            <ul className="steps-grid" role="list">
              <li className="step-card">
                <div className="feature-icon" aria-hidden>1️⃣</div>
                <h3>Speak or paste</h3>
                <p>Say a few words or paste part of a verse.</p>
              </li>
              <li className="step-card">
                <div className="feature-icon" aria-hidden>2️⃣</div>
                <h3>We find the match</h3>
                <p>Ayat.ai pinpoints the exact Surah and Ayah for you.</p>
              </li>
              <li className="step-card">
                <div className="feature-icon" aria-hidden>3️⃣</div>
                <h3>Learn and explore</h3>
                <p>Open the verse with translation, transliteration, and context.</p>
              </li>
            </ul>
          </div>
        </section>

        {/* Screenshots */}
        <section className="screenshots">
          <div className="container">
            <h2 className="section-title">App preview</h2>
            <div className="gallery">
              {screenshots.map((src, i) => (
                <img key={src} src={src} alt={`Ayat.ai app screen ${i + 1}`} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {year} Ayat.ai — All rights reserved.</p>
          <div className="socials" aria-label="Social links">
            <a
              href="https://github.com/haaffiiizzz/ayat.ai"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noreferrer"
            >
              Google Play
            </a>
            <a
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noreferrer"
            >
              App Store
            </a>
            <a href="mailto:abdulhafiz@ayat.ai">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
