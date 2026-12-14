import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useResponsive from "../../hooks/useResponsive";
import { erpnextPublicOrigin } from "../../config/erpnextPublic";

/**
 * PREVIEW writing feed — "latest thinking" in the real brand: the display serif
 * headings, earthy palette, grayscale editorial imagery. Built from the live
 * /api/blog feed (no backend change).
 */
const INK = "#46443f";
const CREAM = "#F5F4EF";
const GREEN = "#6B705C";
const MUTED = "#8a877f";
const GREIGE = "#E5E2D9";

type Api = { name: string; title: string; blog_category?: string; published_on?: string; blog_intro?: string; meta_image?: string };
type Card = { slug: string; title: string; category: string; date: string; dek: string; image: string };

function imgUrl(p?: string) {
  if (!p) return "";
  if (p.startsWith("http")) return p;
  if (!erpnextPublicOrigin) return p.startsWith("/") ? p : `/${p}`;
  return `${erpnextPublicOrigin}${p.startsWith("/") ? "" : "/"}${p}`;
}
function fmt(d?: string) {
  return d ? new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "Recent";
}
function plain(h?: string) {
  const raw = (h || "").trim();
  if (!raw) return "";
  if (typeof document === "undefined") return raw.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const d = document.createElement("div");
  d.innerHTML = raw;
  return (d.textContent || "").replace(/\s+/g, " ").trim();
}

function FeedCard({ c, isMobile }: { c: Card; isMobile: boolean }) {
  const [hover, setHover] = useState(false);
  return (
    <Link
      to={`/blog/${c.slug}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ textDecoration: "none", display: "block", transform: hover ? "translateY(-4px)" : "none", transition: "transform 0.3s ease" }}
    >
      <div
        style={{
          width: "100%",
          aspectRatio: "4 / 3",
          overflow: "hidden",
          background: GREIGE,
          marginBottom: "18px",
          borderRadius: "4px",
        }}
      >
        {c.image ? (
          <img
            src={c.image}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: hover ? "grayscale(0.15)" : "grayscale(1)",
              transform: hover ? "scale(1.04)" : "none",
              transition: "filter 0.4s ease, transform 0.5s ease",
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--display-serif)",
              fontWeight: 700,
              fontSize: "40px",
              color: "rgba(107,112,92,0.3)",
            }}
          >
            EA
          </div>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "0 0 10px" }}>
        <span style={{ width: "18px", height: "2px", background: GREEN, display: "inline-block", flexShrink: 0 }} />
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: GREEN }}>
          {c.category} &nbsp;·&nbsp; {c.date}
        </span>
      </div>

      <h3
        style={{
          fontFamily: "var(--display-serif)",
          fontWeight: 700,
          fontSize: isMobile ? "22px" : "25px",
          lineHeight: 1.18,
          color: INK,
          margin: "0 0 10px",
          letterSpacing: "-0.3px",
        }}
      >
        {c.title}
      </h3>

      {c.dek && (
        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: "15px", lineHeight: 1.6, color: MUTED, margin: 0 }}>
          {c.dek.length > 120 ? `${c.dek.slice(0, 117).trim()}…` : c.dek}
        </p>
      )}
    </Link>
  );
}

export default function WritingCards() {
  const { isMobile } = useResponsive();
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    let off = false;
    (async () => {
      try {
        const r = await fetch("/api/blog");
        const d = await r.json();
        const raw: Api[] = Array.isArray(d.posts) ? d.posts : [];
        const mapped = raw.slice(0, 3).map((p) => ({
          slug: p.name,
          title: p.title || p.name,
          category: p.blog_category || "Writing",
          date: fmt(p.published_on),
          dek: plain(p.blog_intro),
          image: imgUrl(p.meta_image),
        }));
        if (!off) setCards(mapped);
      } catch {
        if (!off) setCards([]);
      }
    })();
    return () => { off = true; };
  }, []);

  return (
    <section style={{ background: CREAM, padding: isMobile ? "64px 24px" : "104px 48px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "24px",
            marginBottom: isMobile ? "36px" : "56px",
            borderBottom: "1px solid rgba(70,68,63,0.14)",
            paddingBottom: isMobile ? "24px" : "28px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
              <span style={{ width: "30px", height: "2px", background: GREEN, display: "inline-block" }} />
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: isMobile ? "11px" : "13px", color: GREEN }}>
                From the journal
              </span>
            </div>
            <h2
              style={{
                fontFamily: "var(--display-serif)",
                fontWeight: 700,
                fontSize: isMobile ? "32px" : "48px",
                lineHeight: 1.04,
                letterSpacing: "-0.6px",
                color: INK,
                margin: 0,
              }}
            >
              Latest thinking
            </h2>
          </div>

          <Link
            to="/blog"
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 600,
              fontSize: "13px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: GREEN,
              textDecoration: "none",
              whiteSpace: "nowrap",
              paddingBottom: "4px",
            }}
          >
            View all ↗
          </Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: isMobile ? "40px" : "40px" }}>
          {cards.map((c) => (
            <FeedCard key={c.slug} c={c} isMobile={isMobile} />
          ))}
        </div>
      </div>
    </section>
  );
}
