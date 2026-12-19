import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, usePageMeta } from "../lib/seo";
import SiteNav from "../components/SiteNav";
import Hero from "../components/Hero";
import ToolStrip from "../components/ToolStrip";
import Services from "../components/Services";
import Work from "../components/Work";
import Experience from "../components/Experience";
import Pipeline from "../components/Pipeline";
import Reviews from "../components/Reviews";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

export default function Landing() {
  const { hash } = useLocation();
  usePageMeta(DEFAULT_TITLE, DEFAULT_DESCRIPTION, "/");

  // Arriving from another page with a #section link (e.g. /#work from a project page).
  useEffect(() => {
    if (hash) scrollToSection(hash.slice(1));
  }, [hash]);

  return (
    <>
      <SiteNav onNavigate={scrollToSection} />
      <main>
        <Hero onHire={() => scrollToSection("contact")} />
        <ToolStrip />
        <Services />
        <Work />
        <Experience />
        <Pipeline />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
