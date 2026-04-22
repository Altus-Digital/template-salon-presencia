import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

export function Team() {
  const { team } = siteConfig;
  const { ref, inView } = useReveal<HTMLDivElement>();

  if (!team?.length) return null;

  return (
    <section id="equipo" className="py-24 bg-white">
      <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Nuestro equipo
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
            Manos que <span className="italic">escuchan primero</span>
          </h2>
          <p className="text-ink-muted">
            Seis mujeres formadas en el extranjero. Cada una con su especialidad y su mirada.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((m) => (
            <div
              key={m.slug}
              className="card-lift rounded-2xl overflow-hidden bg-surface border border-slate-200 hover:border-accent/40 hover:shadow-md"
            >
              <div className="aspect-[4/5] overflow-hidden bg-slate-100">
                <img src={m.photoUrl} alt={m.name} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-wider text-accent font-semibold mb-1">{m.role}</p>
                <h3 className="font-display text-xl text-ink mb-1">{m.name}</h3>
                <p className="text-xs text-ink-muted mb-3">{m.years} años · {m.specialties.slice(0, 2).join(" · ")}</p>
                <p className="text-sm text-ink-muted leading-relaxed mb-4">{m.bio}</p>
                <a
                  href={`https://instagram.com/${m.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-ink hover:text-accent transition-colors"
                >
                  <Icon name="instagram" className="w-4 h-4" />
                  {m.instagram}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
