"use client";

import { useEffect, useRef, useState } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#themes", label: "Themes" },
  { href: "#programme", label: "Programme" },
  { href: "#speakers", label: "Speakers" },
  { href: "#partners", label: "Partners" },
];

export default function Nav() {
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const onScroll = () => {
      let current = "";
      sections.forEach((s) => {
        const el = s as HTMLElement;
        if (window.scrollY >= el.offsetTop - 100) current = el.id;
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <nav>
        <a className="nav-logo" href="#">
          <div className="nav-logo-mark">REF</div>
          <div className="nav-logo-text">
            Roma Economic Forum
            <br />
            <span>Brussels</span>
          </div>
        </a>

        <ul className="nav-links">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={activeSection === href.slice(1) ? "active" : ""}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href="#register" className="nav-cta">
              Register Now
            </a>
          </li>
        </ul>

        <button
          className="nav-hamburger"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div ref={menuRef} className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <ul>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href="#register" onClick={() => setMenuOpen(false)}>
              Register Now
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
