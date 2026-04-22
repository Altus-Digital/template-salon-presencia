import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

const tagStyles: Record<string, string> = {
  popular: "bg-accent/15 text-accent border-accent/30",
  nuevo: "bg-blue-100 text-blue-700 border-blue-200",
  signature: "bg-brand/10 text-brand border-brand/20",
  bridal: "bg-rose-100 text-rose-700 border-rose-200",
};

const tagLabels: Record<string, string> = {
  popular: "★ Popular",
  nuevo: "Nuevo",
  signature: "Signature",
  bridal: "Novias",
};

export function Services() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const { services, contact, integrations } = siteConfig;

  return (
    <section id="servicios" className="py-24 bg-surface">
      <div ref={ref} className={`max-w-5xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 bg-brand/5 text-brand text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Nuestros servicios
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
            Un ritual <span className="italic">a tu medida</span>
          </h2>
          <p className="text-ink-muted">
            Cada servicio comienza con una consulta corta. Precios en MXN.
          </p>
        </div>

        <div className="space-y-12">
          {services.map((cat) => (
            <div key={cat.title}>
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-200">
                <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                  <Icon name={cat.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl text-ink tracking-tightest">
                  {cat.title}
                </h3>
              </div>
              <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                {cat.items.map((item) => (
                  <div key={item.name} className="card-lift">
                    <div className="flex items-baseline gap-3 mb-1">
                      <h4 className="font-display font-semibold text-base text-ink flex-1">
                        {item.name}
                      </h4>
                      <span className="flex-shrink-0 font-display font-semibold text-ink tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-ink-muted leading-relaxed mb-2">{item.description}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      {item.duration && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
                          <Icon name="clock" className="w-3 h-3" />
                          {item.duration}
                        </span>
                      )}
                      {item.tags && item.tags.length > 0 && item.tags.map((t) => (
                        <span
                          key={t}
                          className={`inline-block px-2 py-0.5 text-[10px] font-semibold rounded-full border uppercase tracking-wider ${tagStyles[t] || "bg-slate-100 text-slate-600 border-slate-200"}`}
                        >
                          {tagLabels[t] || t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, me gustaría reservar un servicio.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-white font-semibold rounded-full shadow-lg shadow-accent/30 hover:brightness-110 transition"
          >
            <Icon name="whatsapp" className="w-5 h-5" />
            Reserva tu ritual
          </a>
          {integrations.booking.freshaUrl && (
            <a
              href={integrations.booking.freshaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-brand text-brand font-semibold rounded-full hover:bg-brand hover:text-white transition"
            >
              <Icon name="calendar" className="w-5 h-5" />
              Agendar en Fresha
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
