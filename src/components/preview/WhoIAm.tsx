import { Link } from "react-router-dom";
import useResponsive from "../../hooks/useResponsive";

/**
 * PREVIEW intro — Seth-Godin-style. "faith. insight. impact." sits in its own
 * lane on the LEFT (lowercase, faint) so no text overlaps it. Then the content
 * (kicker, serif headline with a colour accent, paragraph, blog + about
 * buttons). Text-only, like the Godin reference. Brand palette.
 */
const INK = "#46443f";
const CREAM = "#F5F4EF";
const GREEN = "#6B705C";

export default function WhoIAm() {
  const { isMobile } = useResponsive();

  return (
    <section style={{ background: CREAM, overflow: "hidden", padding: isMobile ? "56px 24px" : "104px 48px" }}>
      <div
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "0.42fr 1.58fr",
          gap: isMobile ? "28px" : "48px",
          alignItems: "end",
        }}
      >
        {/* Texture lane: faith. insight. impact. — lowercase, faint, its own column */}
        <div
          aria-hidden="true"
          style={{
            fontFamily: "var(--display-serif)",
            fontWeight: 600,
            fontSize: isMobile ? "44px" : "92px",
            lineHeight: 0.98,
            color: "rgba(107,112,92,0.15)",
            letterSpacing: "-2px",
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          faith.
          <br />
          insight.
          <br />
          impact.
        </div>

        {/* Content */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "22px" }}>
            <span style={{ width: "30px", height: "2px", background: GREEN, display: "inline-block" }} />
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: isMobile ? "11px" : "13px", color: GREEN }}>
              Data analyst · Pastor · Writer
            </span>
          </div>

          <h2
            style={{
              fontFamily: "var(--display-serif)",
              fontWeight: 700,
              color: INK,
              fontSize: isMobile ? "34px" : "60px",
              lineHeight: 1.08,
              letterSpacing: "-0.5px",
              margin: 0,
            }}
          >
            Making sense of complexity.
            <br />
            <span style={{ color: GREEN }}>Building what lasts.</span>
          </h2>

          <div
            style={{
              display: isMobile ? "block" : "flex",
              alignItems: "flex-end",
              gap: isMobile ? "0" : "48px",
              marginTop: isMobile ? "24px" : "32px",
            }}
          >
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              color: "#5f5d57",
              fontSize: isMobile ? "17px" : "20px",
              lineHeight: 1.6,
              margin: 0,
              flex: 1,
              maxWidth: "62ch",
              textAlign: "justify",
            }}
          >
            I work with data, lead people, serve communities and write about
            ideas that matter. Across these different pursuits runs a common
            thread: a curiosity about how things work, a conviction about what
            they could become, and a commitment to making a meaningful
            difference.
          </p>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch", gap: "12px", flexShrink: 0, marginTop: isMobile ? "24px" : "0" }}>
            <Link
              to="/blog"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "15px 28px",
                background: GREEN,
                color: CREAM,
                textDecoration: "none",
                borderRadius: "999px",
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: "15px",
              }}
            >
              Read my blog ↗
            </Link>
            <Link
              to="/about"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "15px 28px",
                background: "transparent",
                color: INK,
                textDecoration: "none",
                border: "1.5px solid rgba(70,68,63,0.4)",
                borderRadius: "999px",
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: "15px",
              }}
            >
              About me
            </Link>
          </div>
          </div>
        </div>

      </div>
    </section>
  );
}
