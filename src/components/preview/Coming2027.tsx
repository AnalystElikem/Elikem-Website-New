import { useState } from "react";
import useResponsive from "../../hooks/useResponsive";

/**
 * PREVIEW "Coming in 2027" teaser — the 2027 newsletter, "Keep the compass
 * pointing north." Reuses the sage newsletter band (brand palette, display
 * serif heading, compass motif) and the working /api/newsletter/subscribe
 * endpoint, with the same honeypot + render-time spam guards as the live footer.
 * First draft — copy to be tweaked.
 */
const CREAM = "#F5F4EF";
const GREEN = "#6B705C";
const INK = "#46443f";

function Compass() {
  return (
    <svg width="46" height="46" viewBox="0 0 40 40" fill="none" aria-hidden="true" style={{ marginBottom: "20px" }}>
      <circle cx="20" cy="20" r="18" stroke="rgba(245,244,239,0.45)" strokeWidth="1.4" />
      <circle cx="20" cy="20" r="1.6" fill={CREAM} />
      <path d="M20 6 L24 20 L20 17.5 L16 20 Z" fill={CREAM} />
      <path d="M20 34 L16 20 L20 22.5 L24 20 Z" fill="rgba(245,244,239,0.35)" />
    </svg>
  );
}

export default function Coming2027() {
  const { isMobile } = useResponsive();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const [website, setWebsite] = useState(""); // honeypot — must stay empty
  const [formRenderedAt] = useState(() => Date.now());

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setIsError(false);
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website, formRenderedAt }),
      });
      if (res.ok) {
        setMessage("You’re on the list. Look out for it in 2027.");
        setEmail("");
      } else {
        const err = await res.json().catch(() => ({}));
        const reason = (err as { reason?: string }).reason;
        setIsError(true);
        if (reason === "invalid_email" || reason === "undeliverable_domain" || reason === "disposable_email") {
          setMessage("That email doesn’t look deliverable. Mind checking it?");
        } else if (reason === "too_many_requests") {
          setMessage("Too many attempts just now. Please try again shortly.");
        } else {
          setMessage("Something went wrong. Please try again.");
        }
      }
    } catch (error) {
      setIsError(true);
      setMessage("Error signing up. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={{ background: GREEN, padding: isMobile ? "64px 24px" : "104px 48px" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
        <Compass />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "22px" }}>
          <span style={{ width: "28px", height: "2px", background: "rgba(245,244,239,0.6)", display: "inline-block" }} />
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", fontSize: isMobile ? "11px" : "12px", color: "rgba(245,244,239,0.85)" }}>
            Coming in 2027
          </span>
          <span style={{ width: "28px", height: "2px", background: "rgba(245,244,239,0.6)", display: "inline-block" }} />
        </div>

        <h2
          style={{
            fontFamily: "var(--display-serif)",
            fontWeight: 700,
            fontSize: isMobile ? "32px" : "50px",
            lineHeight: 1.08,
            letterSpacing: "-0.5px",
            color: CREAM,
            margin: "0 0 20px",
          }}
        >
          keep the compass
          <br />
          pointing north
        </h2>

        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            fontSize: isMobile ? "16px" : "18px",
            lineHeight: 1.7,
            color: "rgba(245,244,239,0.85)",
            margin: "0 auto 16px",
            maxWidth: "54ch",
          }}
        >
          A special newsletter for young professionals. Clarity for the journey,
          hope for the difficult days, and direction for what comes next.
        </p>

        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            fontSize: isMobile ? "16px" : "18px",
            lineHeight: 1.7,
            color: "rgba(245,244,239,0.85)",
            margin: "0 auto 36px",
          }}
        >
          Be the first to get it when it launches.
        </p>

        <form
          onSubmit={handleSubscribe}
          style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: "12px", maxWidth: "500px", margin: "0 auto" }}
        >
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
          />

          <input
            type="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              flex: 1,
              minWidth: 0,
              padding: "16px 18px",
              border: "none",
              borderRadius: "999px",
              background: CREAM,
              color: INK,
              outline: "none",
              fontSize: "15px",
              fontFamily: "Inter, sans-serif",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "16px 30px",
              background: INK,
              color: CREAM,
              border: "none",
              borderRadius: "999px",
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: 600,
              fontSize: "15px",
              fontFamily: "Inter, sans-serif",
              opacity: loading ? 0.6 : 1,
              whiteSpace: "nowrap",
            }}
          >
            {loading ? "…" : "Keep me posted"}
          </button>
        </form>

        {message && (
          <p style={{ marginTop: "16px", fontSize: "14px", fontFamily: "Inter, sans-serif", color: isError ? "#f4d4d0" : CREAM }}>
            {message}
          </p>
        )}

        <p style={{ marginTop: "18px", fontSize: "13px", fontFamily: "Inter, sans-serif", color: "rgba(245,244,239,0.6)" }}>
          No noise. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
