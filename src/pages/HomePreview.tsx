import Navbar from "../components/Navbar";

import FreeGiftHero from "../components/preview/FreeGiftHero";
import WhoIAm from "../components/preview/WhoIAm";
import WritingCards from "../components/preview/WritingCards";
import Coming2027 from "../components/preview/Coming2027";
import PreviewFooter from "../components/preview/PreviewFooter";

/**
 * PREVIEW home, served at /preview only — the live "/" home is untouched.
 *
 * We're building this section by section. Per Elikem's direction, the home now
 * LEADS with the free gift (James-Clear style, whole book free), then the
 * writing. More sections to follow.
 */
export default function HomePreview() {
  return (
    <div
      className="page-with-fixed-nav"
      style={{ background: "#faf8f2", fontFamily: "Inter, sans-serif" }}
    >
      <Navbar />

      <FreeGiftHero />

      <WhoIAm />

      <WritingCards />

      <Coming2027 />

      <PreviewFooter />
    </div>
  );
}
