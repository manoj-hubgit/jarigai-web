import "./App.css";
import sareeSet from "./assets/sareeSet.png";

function App() {
  return (
    <div className="page-wrapper">
      <header className="header">
        <div className="logo-group">
          <span className="ornament">✦</span>
          <h1 className="logo">JARIGAI</h1>
          <span className="ornament">✦</span>
        </div>
        <p className="brand-tagline">THE ART OF TRADITION</p>
      </header>

      <main className="hero">
        <section className="hero-content">
          <p className="eyebrow">A NEW EXPERIENCE IS COMING</p>

          <h2 className="headline">
            Elegance Woven in <span className="italic-gold">Every Thread.</span>
          </h2>

          <div className="divider" />

          <p className="description">
            Handpicked silk sarees crafted with timeless zari heritage. Discover
            the richness of tradition, the warmth of craftsmanship, and drapes
            made to be heirloom treasures.
          </p>

          <a
            href="https://www.instagram.com/jarigai.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="insta-btn"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            FOLLOW ON INSTAGRAM
          </a>

          <div className="highlights">
            <span>Trustworthy</span>
            <span className="dot">•</span>
            <span>Elegant</span>
            <span className="dot">•</span>
            <span>Affordable</span>
          </div>
        </section>

        <section className="hero-visual">
          <div className="image-frame">
            <a
              href="https://www.instagram.com/jarigai.in/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Jarigai on Instagram"
              className="image-link"
            >
              <img
                src={sareeSet}
                alt="Stacked traditional silk sarees with rich gold jarigai borders"
                className="saree-image"
              />
            </a>
            <div className="image-badge">2026 COLLECTION</div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 JARIGAI. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
