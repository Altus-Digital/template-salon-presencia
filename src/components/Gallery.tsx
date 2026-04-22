import { siteConfig } from "@/site.config";
import { useReveal } from "@/hooks/useReveal";

export function Gallery() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  if (!siteConfig.gallery.length) return null;
  return (
    <section id="galeria" className="py-24 bg-surface">
      <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 bg-brand/5 text-brand text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Galería
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
            Atelier, color y <span className="italic">momentos</span>
          </h2>
          <p className="text-ink-muted">Un vistazo al ritual que te espera en el estudio.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {siteConfig.gallery.map((src, i) => (
            <a
              key={i}
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl bg-slate-200"
            >
              <img
                src={src}
                loading="lazy"
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-brand/0 group-hover:bg-brand/20 transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
