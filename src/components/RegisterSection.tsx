"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error" | "duplicate";

export default function RegisterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.status === 201) {
        setStatus("success");
        setEmail("");
      } else if (res.status === 409) {
        setStatus("duplicate");
      } else {
        setStatus("error");
        setErrorMsg(data.error ?? "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection.");
    }
  }

  return (
    <section id="register">
      <div className="section-inner">
        <p className="section-label" style={{ color: "var(--teal)", textAlign: "center" }}>
          Attend the Forum
        </p>
        <h2 className="section-title">
          Be part of the conversation that matters
        </h2>
        <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.5)" }}>
          Register your interest now to receive programme updates, speaker
          announcements, and early access to accreditation.
        </p>

        {status === "success" ? (
          <div
            style={{
              background: "rgba(80,175,77,0.12)",
              border: "1px solid rgba(80,175,77,0.4)",
              borderRadius: "10px",
              padding: "24px 32px",
              maxWidth: "560px",
              margin: "0 auto 24px",
              textAlign: "center",
              color: "#50AF4D",
              fontWeight: 600,
              fontSize: "16px",
            }}
          >
            ✓ You&apos;re registered! We&apos;ll be in touch with updates.
          </div>
        ) : (
          <form className="register-form" onSubmit={handleSubmit}>
            <input
              className="register-input"
              type="email"
              placeholder="Enter your email address"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              disabled={status === "loading"}
            />
            <button
              type="submit"
              className="btn-primary"
              style={{
                whiteSpace: "nowrap",
                opacity: status === "loading" ? 0.7 : 1,
              }}
              disabled={status === "loading"}
            >
              {status === "loading" ? "Registering…" : "Register Interest"}
              {status !== "loading" && (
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
              )}
            </button>
          </form>
        )}

        {status === "duplicate" && (
          <p style={{ color: "var(--gold)", fontSize: "14px", marginBottom: "12px" }}>
            This email is already registered — you&apos;re all set!
          </p>
        )}
        {status === "error" && (
          <p style={{ color: "var(--tomato)", fontSize: "14px", marginBottom: "12px" }}>
            {errorMsg}
          </p>
        )}

        <p className="register-note">
          For partnership &amp; speaker enquiries:{" "}
          <a href="mailto:forum@redi-ngo.eu">forum@redi-ngo.eu</a>
        </p>
      </div>
    </section>
  );
}
