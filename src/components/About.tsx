const pillars = [
  { color: "var(--teal)", label: "Enterprise & Entrepreneurship" },
  { color: "var(--sky)", label: "Access to Finance & Microfinance" },
  { color: "var(--gold)", label: "EU Policy & Legal Advocacy" },
  { color: "var(--tomato)", label: "Digital & Green Inclusion" },
  { color: "var(--violet)", label: "Social Innovation & Impact" },
];

export default function About() {
  return (
    <section id="about">
      <div className="section-inner">
        <div className="about-grid">
          <div className="about-text">
            <p className="section-label">About the Forum</p>
            <h2 className="section-title">
              Europe&apos;s foremost platform for Roma economic equity
            </h2>
            <p className="section-subtitle">
              The Roma Economic Forum Brussels is the flagship annual gathering
              where policymakers, entrepreneurs, financiers, and civil society
              leaders converge to shape the future of Roma inclusion across
              Europe.
            </p>
            <div className="about-quote">
              &ldquo;Economic inclusion is not charity — it is the smartest
              investment Europe can make. The Roma Economic Forum is where that
              investment begins.&rdquo;
            </div>
            <p
              style={{
                fontSize: "15px",
                color: "var(--muted)",
                lineHeight: "1.75",
              }}
            >
              Building on the legacy of previous REDI Summits, the Roma
              Economic Forum Brussels elevates the conversation to the highest
              level of European policy and business — bringing together heads
              of state advisors, EU commissioners, impact investors, and Roma
              entrepreneurs in a single, high-impact setting.
            </p>
          </div>

          <div className="about-visual">
            <div className="about-card">
              <div className="about-card-tag">Forum Mission</div>
              <h3>Bridging the Gap Between Policy and Prosperity</h3>
              <p>
                We create the conditions for Roma communities to lead, not just
                participate — in Europe&apos;s economic, digital, and green
                transitions.
              </p>
              <div className="about-pillars">
                {pillars.map(({ color, label }) => (
                  <div key={label} className="pillar">
                    <div
                      className="pillar-dot"
                      style={{ background: color }}
                    />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
