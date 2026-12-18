import SiteNav from "../components/SiteNav";
import Hero from "../components/Hero";
import ToolStrip from "../components/ToolStrip";
import Services from "../components/Services";
import Work from "../components/Work";
import Experience from "../components/Experience";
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
  return (
    <>
      <SiteNav onNavigate={scrollToSection} />
      <main>
        <Hero onHire={() => scrollToSection("contact")} onWork={() => scrollToSection("work")} />
        <ToolStrip />
        <Services />
        <Work />
        <Experience />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
