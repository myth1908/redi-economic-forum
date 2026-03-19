"use client";

import { useEffect, useRef } from "react";

const themes = [
  {
    cls: "theme-1",
    icon: "💼",
    title: "Roma Enterprise & Innovation",
    body: "Celebrating and accelerating Roma-led businesses across sectors — from tech startups to sustainable SMEs — as engines of community prosperity.",
  },
  {
    cls: "theme-2",
    icon: "🏛️",
    title: "EU Policy & Institutional Change",
    body: "Direct dialogue with EU institutions on the National Roma Strategies, Structural Funds, and the EU Roma Strategic Framework 2020–2030.",
  },
  {
    cls: "theme-3",
    icon: "💰",
    title: "Access to Finance",
    body: "Expanding microfinance, impact investment, and blended finance solutions that reach Roma entrepreneurs who are systematically excluded from traditional banking.",
  },
  {
    cls: "theme-4",
    icon: "🌱",
    title: "Digital & Green Transition",
    body: "Ensuring Roma communities are not left behind in Europe's twin transitions — building skills, creating jobs, and protecting rights in the new economy.",
  },
  {
    cls: "theme-5",
    icon: "📊",
    title: "Data, Research & Evidence",
    body: "Moving policy beyond anecdote with rigorous data collection, impact measurement, and evidence-based advocacy for Roma economic inclusion.",
  },
  {
    cls: "theme-6",
    icon: "🤝",
    title: "Social Cohesion & Rights",
    body: "Addressing discrimination, housing, and education as foundational preconditions for economic participation — rights and economics are inseparable.",
  },
];

export default function Themes() {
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
    <section id="themes">
      <div className="section-inner">
        <p className="section-label">Forum Themes</p>
        <h2 className="section-title">Six pillars driving the agenda</h2>
        <p className="section-subtitle">
          Each session at the Forum is anchored in one of our core thematic
          pillars — ensuring every conversation leads to actionable outcomes.
        </p>
        <div className="themes-grid" ref={ref}>
          {themes.map(({ cls, icon, title, body }) => (
            <div key={title} className={`theme-card ${cls} fade-up`}>
              <div className="theme-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
