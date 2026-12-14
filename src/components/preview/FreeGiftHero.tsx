import { useState } from "react";
import useResponsive from "../../hooks/useResponsive";
import cover from "../../assets/build-cover-architectural.png";

/**
 * PREVIEW free-gift lead section — James-Clear-style, but Elikem gives away the
 * WHOLE book. Bold headline, the real BUILD cover, a "free" stamp, and a working
 * signup that posts to the existing /api/books/gift-signup (backend untouched).
 * Copy is drafted from the book; tweak freely.
 */
const NAVY = "#1f2a4a";
const GOLD = "#d2a44e";

export default function FreeGiftHero() {
  const { isMobile } = useResponsive();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [formRenderedAt] = useState(() => Date.now());

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setIsError(false);
    try {
      const res = await fetch("/api/books/gift-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website, formRenderedAt, subscribe: true }),
      });
      if (res.ok) {
        setMessage("Done. Check your email for BUILD.");
        setEmail("");
      } else {
        const err = await res.json().catch(() => ({}));
        const reason = (err as { reason?: string }).reason;
        setIsError(true);
        setMessage(
          reason === "invalid_email" || reason === "undeliverable_domain" || reason === "disposable_email"
            ? "That email doesn't look deliverable. Mind checking it?"
            : reason === "too_many_requests"
              ? "Too many attempts just now. Try again shortly."
              : "Something went wrong. Please try again."
        );
      }
    } catch {
      setIsError(true);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={{ background: "#faf8f2", padding: isMobile ? "56px 24px 64px" : "90px 24px 96px" }}>
      <div style={{ maxWidth: "820px", margin: "0 auto", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 800,
            color: NAVY,
            fontSize: isMobile ? "32px" : "52px",
            lineHeight: 1.1,
            letterSpacing: "-1px",
            margin: 0,
          }}
        >
          You&apos;re already building your life.
          <br />
          Build it on purpose.
        </h1>

        {/* Cover + free stamp */}
        <div style={{ position: "relative", display: "inline-block", margin: isMobile ? "36px 0 28px" : "48px 0 36px" }}>
          <img
            src={cover}
            alt="BUILD: A Framework for an Intentional and Impactful Life, by Elikem Aflakpui"
            style={{
              width: isMobile ? "220px" : "300px",
              height: "auto",
              display: "block",
              boxShadow: "0 24px 48px rgba(31,42,74,0.22)",
              borderRadius: "2px",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: isMobile ? "-16px" : "-22px",
              right: isMobile ? "-16px" : "-30px",
              width: isMobile ? "84px" : "104px",
              height: isMobile ? "84px" : "104px",
              borderRadius: "50%",
              background: GOLD,
              color: NAVY,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: isMobile ? "12px" : "14px",
              lineHeight: 1.15,
              letterSpacing: "0.02em",
              transform: "rotate(8deg)",
              padding: "8px",
            }}
          >
            The whole
            <br />
            book, free
          </div>
        </div>

        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            color: NAVY,
            fontSize: isMobile ? "18px" : "22px",
            lineHeight: 1.5,
            maxWidth: "30ch",
            margin: "0 auto",
          }}
        >
          Get <em style={{ fontStyle: "italic" }}>BUILD</em> free. Not a sample,
          not one chapter. The complete framework for an intentional, impactful
          life.
        </p>

        {/* Form */}
        <form
          onSubmit={submit}
          style={{
            position: "relative",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? "12px" : "0",
            maxWidth: "560px",
            margin: isMobile ? "28px auto 0" : "32px auto 0",
          }}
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
            required
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              flex: 1,
              padding: "16px 18px",
              fontSize: "16px",
              fontFamily: "Inter, sans-serif",
              border: `1px solid ${NAVY}`,
              borderRight: isMobile ? `1px solid ${NAVY}` : "none",
              outline: "none",
              background: "#fff",
              color: NAVY,
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "16px 28px",
              background: GOLD,
              color: NAVY,
              border: `1px solid ${GOLD}`,
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: "15px",
              whiteSpace: "nowrap",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Sending…" : "Send me the book"}
          </button>
        </form>

        <p
          style={{
            maxWidth: "440px",
            margin: "16px auto 0",
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            lineHeight: 1.6,
            color: "#6b6f78",
          }}
        >
          You&apos;ll also get occasional notes on building a life and career with
          intention, clarity, and faith at the centre. No noise, and you can
          unsubscribe anytime.
        </p>

        {message && (
          <p style={{ marginTop: "14px", fontFamily: "Inter, sans-serif", fontSize: "14px", color: isError ? "#b23b3b" : "#2f7a4f" }}>
            {message}
          </p>
        )}

        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 300,
            fontSize: isMobile ? "15px" : "16px",
            lineHeight: 1.7,
            color: "#5c5f66",
            maxWidth: "52ch",
            margin: isMobile ? "32px auto 0" : "44px auto 0",
          }}
        >
          Four pillars, seven facets, one honest question: are you building well?
          BUILD is a lens for seeing your life, career, and decisions as something
          you are constructing on purpose, with structure, alignment, and God at
          the centre.
        </p>
      </div>
    </section>
  );
}
