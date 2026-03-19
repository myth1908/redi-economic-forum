"use client";

import { useState } from "react";

type SessionType = "keynote" | "panel" | "workshop" | "networking" | "break";

interface Session {
  time: string;
  type: SessionType;
  title: string;
  description: string;
  highlight?: boolean;
}

const dayOne: Session[] = [
  {
    time: "08:30",
    type: "networking",
    title: "Registration & Welcome Coffee",
    description: "Arrivals, accreditation, and informal networking in the Grand Atrium.",
  },
  {
    time: "09:30",
    type: "keynote",
    title: "Welcome Address & State of Roma Inclusion in Europe",
    description: "High-level opening remarks from EU institutional partners and REDI leadership.",
    highlight: true,
  },
  {
    time: "10:30",
    type: "panel",
    title: "From Strategy to Reality: The EU Roma Strategic Framework in Practice",
    description:
      "Senior officials and civil society assess what's working — and what isn't — in the implementation of National Roma Strategies across member states.",
  },
  {
    time: "12:00",
    type: "break",
    title: "Networking Lunch",
    description: "Hosted lunch with curated roundtable conversations on selected topics.",
  },
  {
    time: "13:30",
    type: "keynote",
    title: "Money, Power, Values: Reshaping the Narrative Around Roma Economic Agency",
    description:
      "A landmark address on how media, data, and storytelling can drive systemic change.",
    highlight: true,
  },
  {
    time: "14:30",
    type: "panel",
    title: "Financing Inclusion: Microfinance, Impact Investment & Roma Enterprise",
    description:
      "Investors, fund managers, and Roma entrepreneurs discuss what financing models are scaling and why.",
  },
  {
    time: "16:00",
    type: "workshop",
    title: "Roma & the Green Economy: Jobs, Skills, and Climate Justice",
    description:
      "Interactive workshop on green transition opportunities specifically designed for Roma communities.",
  },
  {
    time: "17:30",
    type: "keynote",
    title: "Forum Declaration & Commitments Ceremony",
    description:
      "Adoption of the Brussels Forum Declaration — a set of concrete commitments from institutional partners.",
    highlight: true,
  },
  {
    time: "18:30",
    type: "networking",
    title: "Gala Reception",
    description: "Evening reception celebrating Roma entrepreneurs and changemakers.",
  },
];

const dayTwo: Session[] = [
  {
    time: "09:00",
    type: "networking",
    title: "Morning Coffee & Networking",
    description: "Informal networking and breakfast for all registered delegates.",
  },
  {
    time: "10:00",
    type: "workshop",
    title: "Roma Youth Entrepreneurship Bootcamp",
    description:
      "A hands-on session for young Roma entrepreneurs to pitch ideas and receive mentorship from senior leaders.",
  },
  {
    time: "11:30",
    type: "panel",
    title: "Digital Inclusion: Access, Skills, and Opportunity",
    description:
      "How digital tools and platforms can remove barriers and create new economic pathways for Roma communities.",
  },
  {
    time: "13:00",
    type: "break",
    title: "Lunch Break",
    description: "Open networking lunch.",
  },
  {
    time: "14:30",
    type: "workshop",
    title: "Side Events & Bilateral Meetings",
    description:
      "Facilitated bilateral sessions between institutional partners, NGOs, and Roma business networks.",
  },
  {
    time: "16:30",
    type: "keynote",
    title: "Closing Reflections",
    description: "Forum summary and next steps from the REDI team and partners.",
    highlight: true,
  },
];

const tagClass: Record<SessionType, string> = {
  keynote: "tag-keynote",
  panel: "tag-panel",
  workshop: "tag-workshop",
  networking: "tag-networking",
  break: "tag-break",
};

const tagLabel: Record<SessionType, string> = {
  keynote: "Keynote",
  panel: "Panel Discussion",
  workshop: "Workshop",
  networking: "Networking",
  break: "Break",
};

export default function Programme() {
  const [activeDay, setActiveDay] = useState(0);
  const sessions = activeDay === 0 ? dayOne : dayTwo;

  return (
    <section id="programme">
      <div className="section-inner">
        <p className="section-label">Programme</p>
        <h2 className="section-title">A full day of high-impact dialogue</h2>
        <p className="section-subtitle">
          From morning keynotes to evening networking — every moment is designed
          for connection, insight, and action.
        </p>
        <div className="programme-layout" style={{ marginTop: "48px" }}>
          <div className="programme-nav">
            {[
              { label: "Day One", sub: "Forum & Plenary" },
              { label: "Day Two", sub: "Workshops & Side Events" },
            ].map(({ label, sub }, i) => (
              <button
                key={label}
                className={`prog-day${activeDay === i ? " active" : ""}`}
                onClick={() => setActiveDay(i)}
              >
                <strong>{label}</strong>
                <span className="prog-day-label">{sub}</span>
              </button>
            ))}
          </div>

          <div className="programme-sessions">
            {sessions.map((s) => (
              <div
                key={s.time + s.title}
                className={`session${s.highlight ? " session-keynote" : ""}`}
              >
                <div className="session-time">{s.time}</div>
                <div className="session-body">
                  <div className={`session-type ${tagClass[s.type]}`}>
                    {tagLabel[s.type]}
                  </div>
                  <h4>{s.title}</h4>
                  <p>{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
