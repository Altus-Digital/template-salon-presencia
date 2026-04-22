import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function Philosophy() {
  const { philosophy, contact, integrations } = siteConfig;
  if (!philosophy) return null;

  const ctaHref =
    integrations.booking.freshaUrl ||
    `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, me gustaría reservar un ritual.")}`;

  return (
    <section id="filosofia" className="bg-white">
      <div className="grid md:grid-cols-2 min-h-[560px]">
        {/* Imagen */}
        <div
          className="relative min-h-[320px] md:min-h-full bg-slate-900"
          style={{
            backgroundImage: `url('${philosophy.imageUrl}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden
        />

        {/* Texto */}
        <div className="flex items-center bg-[#faf7f2] px-8 md:px-16 py-16 md:py-24">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl md:text-5xl text-brand leading-tight mb-6">
              {philosophy.eyebrow}{" "}
              <span className="italic font-normal">{philosophy.title}</span>
            </h2>
            <p className="text-ink text-base md:text-lg leading-relaxed mb-8">
              {philosophy.body}
            </p>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand hover:bg-brand-light text-white font-medium rounded-full transition-colors"
            >
              <Icon name="calendar" className="w-4 h-4" />
              {philosophy.ctaLabel.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="italic">
                {philosophy.ctaLabel.split(" ").slice(-1)}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
