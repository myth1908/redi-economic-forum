export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="hero-inner">
        <div className="hero-eyebrow">Brussels · 2025 · The Flagship Forum</div>
        <h1 className="hero-title">
          The Roma
          <br />
          <em>Economic Forum</em>
        </h1>
        <p className="hero-location">Brussels, Belgium</p>
        <p className="hero-tagline">
          Where policy meets enterprise — the premier gathering for Roma
          economic inclusion, social equity, and sustainable prosperity in
          Europe.
        </p>
        <div className="hero-meta">
          <div className="hero-meta-item">
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            October 2025 — Date TBC
          </div>
          <div className="hero-meta-item">
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Palais d&apos;Egmont, Brussels
          </div>
          <div className="hero-meta-item">
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            300+ Attendees Expected
          </div>
        </div>
        <div className="hero-actions">
          <a href="#register" className="btn-primary">
            Register Interest
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a href="#programme" className="btn-secondary">
            View Programme
          </a>
        </div>
      </div>
      <div className="hero-scroll">
        <div className="hero-scroll-line" />
        Scroll
      </div>
    </section>
  );
}
