import { useEffect, useState } from "react";
import { siteConfig } from "./site.config";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Philosophy } from "./components/Philosophy";
import { Stats } from "./components/Stats";
import { Services } from "./components/Services";
import { WhyUs } from "./components/WhyUs";
import { Team } from "./components/Team";
import { Gallery } from "./components/Gallery";
import { BeforeAfter } from "./components/BeforeAfter";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { Location } from "./components/Location";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { CookieBanner } from "./components/CookieBanner";
import { LegalModal } from "./components/LegalModal";
import { SchemaOrg } from "./components/SchemaOrg";

export default function App() {
  const [legal, setLegal] = useState<{ open: boolean; tab: "privacy" | "terms" }>({
    open: false,
    tab: "privacy",
  });

  // Inyecta el tema desde site.config como CSS variables + meta tags
  useEffect(() => {
    const { theme, business } = siteConfig;
    const root = document.documentElement;
    root.style.setProperty("--brand", theme.brand);
    root.style.setProperty("--brand-dark", theme.brandDark);
    root.style.setProperty("--brand-light", theme.brandLight);
    root.style.setProperty("--accent", theme.accent);
    document.title = `${business.name} — ${business.tagline}`;

    // Meta description + OG tags dinámicos
    setMeta("description", business.shortDescription);
    setMeta("og:title", `${business.name} — ${business.tagline}`, true);
    setMeta("og:description", business.shortDescription, true);
    setMeta("og:type", "website", true);
    setMeta("theme-color", theme.brand);
  }, []);

  const openPrivacy = () => setLegal({ open: true, tab: "privacy" });
  const openTerms = () => setLegal({ open: true, tab: "terms" });

  return (
    <>
      <SchemaOrg />
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Stats />
        <Services />
        <WhyUs />
        <Team />
        <BeforeAfter />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Location />
        <Contact />
      </main>
      <Footer onOpenPrivacy={openPrivacy} onOpenTerms={openTerms} />
      <WhatsAppFloat />
      <CookieBanner onOpenPrivacy={openPrivacy} />
      <LegalModal
        open={legal.open}
        tab={legal.tab}
        onClose={() => setLegal((s) => ({ ...s, open: false }))}
        onChangeTab={(tab) => setLegal({ open: true, tab })}
      />
    </>
  );
}

function setMeta(name: string, content: string, isProperty = false) {
  const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    if (isProperty) el.setAttribute("property", name);
    else el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}
