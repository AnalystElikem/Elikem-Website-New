import { Link } from "react-router-dom";
import useResponsive from "../../hooks/useResponsive";
import { socialLinks } from "../../config/social";

/**
 * PREVIEW footer — on-brand close to the home page. Earthy charcoal band,
 * Display-serif wordmark, nav + socials. No email capture here: the free-gift
 * hero already collects email (with an optional newsletter opt-in), so the
 * footer is purely navigation + sign-off and doesn't repeat the ask.
 */
const CHARCOAL = "#3b3934";
const CREAM = "#F5F4EF";
const GREEN = "#8a9079";

const NAV: { label: string; to: string }[] = [
  { label: "About", to: "/about" },
  { label: "Writing", to: "/blog" },
  { label: "Free Gift", to: "/" },
  { label: "Contact", to: "/contact" },
];

export default function PreviewFooter() {
  const { isMobile } = useResponsive();

  return (
    <footer style={{ background: CHARCOAL, color: CREAM, padding: isMobile ? "56px 24px 32px" : "80px 48px 40px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1.4fr 1fr",
            gap: isMobile ? "40px" : "64px",
            alignItems: "start",
          }}
        >
          {/* Wordmark + line */}
          <div>
            <div
              style={{
                fontFamily: "var(--display-serif)",
                fontWeight: 700,
                fontSize: isMobile ? "30px" : "38px",
                letterSpacing: "-0.5px",
                color: CREAM,
                lineHeight: 1,
              }}
            >
              Elikem Aflakpui
            </div>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                fontSize: isMobile ? "15px" : "16px",
                lineHeight: 1.6,
                color: "rgba(245,244,239,0.6)",
                margin: "18px 0 0",
                maxWidth: "42ch",
              }}
            >
              Data analyst, pastor, and writer. Building a life and work with
              intention, alignment, and faith at the centre.
            </p>

            <a
              href="mailto:hello@elikemaflakpui.com"
              style={{
                display: "inline-block",
                marginTop: "24px",
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
                letterSpacing: "0.02em",
                color: CREAM,
                textDecoration: "none",
                borderBottom: `1px solid ${GREEN}`,
                paddingBottom: "3px",
              }}
            >
              hello@elikemaflakpui.com
            </a>
          </div>

          {/* Nav + socials */}
          <div style={{ display: "flex", flexDirection: "column", gap: "28px", alignItems: isMobile ? "flex-start" : "flex-end" }}>
            <nav style={{ display: "flex", flexWrap: "wrap", gap: "14px 26px", justifyContent: isMobile ? "flex-start" : "flex-end" }}>
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 500,
                    fontSize: "14px",
                    letterSpacing: "0.06em",
                    color: "rgba(245,244,239,0.82)",
                    textDecoration: "none",
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div style={{ display: "flex", gap: "20px" }}>
              {socialLinks.map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    key={i}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="social link"
                    style={{ color: CREAM, opacity: 0.7, display: "inline-flex" }}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <p
          style={{
            margin: isMobile ? "48px 0 0" : "64px 0 0",
            textAlign: "center",
            fontFamily: "var(--display-serif)",
            fontWeight: 500,
            fontStyle: "italic",
            fontSize: isMobile ? "17px" : "22px",
            lineHeight: 1.6,
            color: "rgba(245,244,239,0.85)",
          }}
        >
          Faith at the core. Insight in the lead. Impact as the legacy.
        </p>

        <div style={{ marginTop: "32px", height: "1px", background: "rgba(245,244,239,0.12)" }} />

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: "8px",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "Inter, sans-serif",
            fontSize: "12px",
            color: "rgba(245,244,239,0.45)",
          }}
        >
          <span>© {new Date().getFullYear()} Elikem Aflakpui. All rights reserved.</span>
          <span>Accra, Ghana</span>
        </div>
      </div>
    </footer>
  );
}
