import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useCounter } from "@/hooks/useCounter";

export function Hero() {
  const { business, contact, integrations } = siteConfig;
  const years = useCounter(business.yearsExperience ?? 8, 1400);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white pt-28 pb-20">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand/95 via-brand/50 to-transparent pointer-events-none" />

      {/* Accent glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/25 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-semibold rounded-full border border-accent/30 mb-5 uppercase tracking-wider">
            {business.cuisineType}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tightest mb-5">
            {business.tagline.split(" ").slice(0, -2).join(" ")}{" "}
            <span className="italic font-normal">{business.tagline.split(" ").slice(-2).join(" ")}</span>
          </h1>
          <p className="text-slate-200 text-lg leading-relaxed mb-8 max-w-lg">
            {business.shortDescription}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, me gustaría reservar un servicio.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-accent hover:brightness-110 text-white font-semibold rounded-full transition inline-flex items-center gap-2 shadow-lg shadow-accent/30"
            >
              <Icon name="whatsapp" className="w-5 h-5" />
              Reserva tu ritual
            </a>
            {integrations.booking.freshaUrl && (
              <a
                href={integrations.booking.freshaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-full transition inline-flex items-center gap-2 backdrop-blur"
              >
                <Icon name="calendar" className="w-4 h-4" />
                Agendar en Fresha
              </a>
            )}
          </div>

          <div className="mt-10 flex items-center gap-8 text-sm">
            <div ref={years.ref}>
              <p className="text-3xl font-display text-white tabular-nums">{years.value}+</p>
              <p className="text-slate-300 text-xs uppercase tracking-wider">Años de atelier</p>
            </div>
            <div className="h-10 w-px bg-white/15" />
            <div>
              <p className="text-3xl font-display text-white">12k+</p>
              <p className="text-slate-300 text-xs uppercase tracking-wider">Clientas felices</p>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1595944924311-6c6f01a5af9d?w=1000&q=80"
              alt={business.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 bg-white text-brand rounded-xl shadow-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
              <Icon name="star" className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-sm">4.9 / 5 en Google</p>
              <p className="text-xs text-ink-muted">Más de 800 reseñas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
