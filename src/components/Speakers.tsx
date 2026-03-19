"use client";

import { useEffect, useRef } from "react";

const speakers = [
  {
    initials: "EU",
    name: "EU Commissioner",
    role: "Equality & Non-Discrimination\nEuropean Commission",
    topic: "Opening Keynote",
  },
  {
    initials: "REF",
    name: "REDI Leadership",
    role: "Roma Entrepreneurship\nDevelopment Initiative",
    topic: "State of Roma Inclusion",
  },
  {
    initials: "FI",
    name: "Impact Investor",
    role: "Social Finance & Inclusion\nEuropean Investment Fund",
    topic: "Financing Inclusion Panel",
  },
  {
    initials: "CS",
    name: "Civil Society Leader",
    role: "Roma Rights & Advocacy\nCouncil of Europe",
    topic: "Social Cohesion Panel",
  },
];

export default function Speakers() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="speakers">
      <div className="section-inner">
        <p className="section-label" style={{ color: "var(--teal)" }}>
          Featured Speakers
        </p>
        <h2 className="section-title">Voices that shape the agenda</h2>
        <p className="section-subtitle">
          The Roma Economic Forum brings together Europe&apos;s most influential
          voices in policy, business, finance, and civil society.
        </p>
        <div className="speakers-grid" ref={ref} style={{ marginTop: "48px" }}>
          {speakers.map(({ initials, name, role, topic }) => (
            <div key={name} className="speaker-card fade-up">
              <div className="speaker-photo">
                <div className="speaker-photo-initials">{initials}</div>
                <div className="speaker-photo-accent" />
              </div>
              <div className="speaker-info">
                <div className="speaker-name">{name}</div>
                <div className="speaker-role">
                  {role.split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < role.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </div>
                <div className="speaker-topic">{topic}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="speakers-cta">
          <a href="#register" className="btn-outline-light">
            Speaker announcements coming soon — register to be notified
            <svg
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
