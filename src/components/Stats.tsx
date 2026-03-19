"use client";

import { useEffect, useRef } from "react";

const stats = [
  { number: "300+", label: "Expected Attendees" },
  { number: "30+", label: "Expert Speakers" },
  { number: "12", label: "Panels & Sessions" },
  { number: "20+", label: "Countries Represented" },
];

export default function Stats() {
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
    const items = ref.current?.querySelectorAll(".fade-up");
    items?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats">
      <div className="stats-inner" ref={ref}>
        {stats.map(({ number, label }) => (
          <div key={label} className="stat-item fade-up">
            <div className="stat-number">{number}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
