interface Partner {
  name: string;
  large?: boolean;
}

interface Tier {
  label: string;
  partners: Partner[];
}

const tiers: Tier[] = [
  {
    label: "Institutional Partners",
    partners: [
      { name: "European Commission", large: true },
      { name: "Council of Europe", large: true },
      { name: "European Parliament", large: true },
    ],
  },
  {
    label: "Strategic Partners",
    partners: [
      { name: "REDI NGO" },
      { name: "Eur. Microfinance Network" },
      { name: "POLITICO Europe" },
      { name: "Open Society Foundations" },
    ],
  },
];

export default function Partners() {
  return (
    <section id="partners">
      <div className="section-inner">
        <div className="partners-header">
          <p className="section-label">Partners &amp; Supporters</p>
          <h2 className="section-title">Built with the institutions that matter</h2>
          <p className="section-subtitle">
            The Roma Economic Forum is made possible through the support of
            leading European institutions, foundations, and private partners
            committed to systemic change.
          </p>
        </div>

        {tiers.map(({ label, partners }) => (
          <div key={label} className="partners-tier">
            <div className="partners-tier-label">{label}</div>
            <div className="partners-row">
              {partners.map(({ name, large }) => (
                <div
                  key={name}
                  className={`partner-logo${large ? " large" : ""}`}
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="partners-tier">
          <div className="partners-tier-label">Become a Partner</div>
          <div className="partners-row">
            <a
              href="mailto:forum@redi-ngo.eu"
              className="partner-logo"
              style={{
                borderStyle: "dashed",
                cursor: "pointer",
                color: "var(--teal)",
                borderColor: "rgba(0,189,192,0.3)",
                textDecoration: "none",
              }}
            >
              Your Organisation →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
