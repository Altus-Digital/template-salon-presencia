import { useState, useEffect } from "react";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#nosotros", label: "Atelier" },
  { href: "#galeria", label: "Galería" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#reservar", label: "Reservar" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const linkColor = scrolled
    ? "text-ink hover:text-accent"
    : "text-white/90 hover:text-white";

  const brandColor = scrolled ? "text-brand" : "text-white";

  const logoBoxBg = scrolled
    ? "bg-brand text-white"
    : "bg-white/15 text-white backdrop-blur border border-white/20";

  const freshaUrl = siteConfig.integrations.booking.freshaUrl;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all ${
        scrolled ? "bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className={`flex items-center gap-2 font-display font-semibold text-lg tracking-tightest transition-colors ${brandColor}`}>
          {siteConfig.business.logoUrl ? (
            <img src={siteConfig.business.logoUrl} alt={siteConfig.business.name} className="h-9" />
          ) : (
            <>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-display transition-colors ${logoBoxBg}`}>
                {siteConfig.business.name.charAt(0)}
              </span>
              <span className="italic">{siteConfig.business.name}</span>
            </>
          )}
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors ${linkColor}`}
            >
              {l.label}
            </a>
          ))}
          {freshaUrl && (
            <a
              href={freshaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3 py-2 text-sm font-semibold rounded-full transition inline-flex items-center gap-2 border ${
                scrolled
                  ? "border-brand text-brand hover:bg-brand hover:text-white"
                  : "border-white/40 text-white hover:bg-white/10"
              }`}
            >
              <Icon name="calendar" className="w-4 h-4" />
              Fresha
            </a>
          )}
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-accent hover:brightness-110 text-white text-sm font-semibold rounded-full transition inline-flex items-center gap-2"
          >
            <Icon name="whatsapp" className="w-4 h-4" />
            Reservar
          </a>
        </nav>

        <button
          className={`md:hidden p-2 transition-colors ${scrolled ? "text-ink" : "text-white"}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <Icon name={open ? "close" : "menu"} className="w-6 h-6" />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-slate-200 px-6 py-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-ink"
            >
              {l.label}
            </a>
          ))}
          {freshaUrl && (
            <a
              href={freshaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center px-4 py-2 border border-brand text-brand text-sm font-semibold rounded-full"
            >
              Agendar en Fresha
            </a>
          )}
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center px-4 py-2 bg-accent text-white text-sm font-semibold rounded-full"
          >
            Reservar
          </a>
        </div>
      )}
    </header>
  );
}
