import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";

type Case = {
  title: string;
  description: string;
  before: string;
  after: string;
};

const CASES: Case[] = [
  {
    title: "Color correction → Balayage caramelo",
    description: "De un color global cobrizo dañado a balayage natural en dos sesiones.",
    before: "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=900&q=80",
    after: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&q=80",
  },
  {
    title: "De rubio platinado → Lived-in color",
    description: "Recuperación de cabello con Olaplex y transición a un rubio miel con movimiento.",
    before: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80",
    after: "https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=900&q=80",
  },
  {
    title: "Corte bob francés",
    description: "Transformación de cabello largo sin forma a un bob con textura y volumen.",
    before: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&q=80",
    after: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=900&q=80",
  },
];

function Slider({ item }: { item: Case }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="card-lift rounded-2xl overflow-hidden bg-white border border-slate-200">
      <div className="relative aspect-[4/3] overflow-hidden select-none">
        <img
          src={item.after}
          alt={`Después — ${item.title}`}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src={item.before}
            alt={`Antes — ${item.title}`}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
          style={{ left: `${pos}%` }}
        />
        <span className="absolute top-3 left-3 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider bg-white/85 rounded-full text-ink">
          Antes
        </span>
        <span className="absolute top-3 right-3 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider bg-brand/90 text-white rounded-full">
          Después
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(parseInt(e.target.value, 10))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          aria-label="Mover slider antes y después"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg text-ink mb-1">{item.title}</h3>
        <p className="text-sm text-ink-muted leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
}

export function BeforeAfter() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  return (
    <section id="transformaciones" className="py-24 bg-surface">
      <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Transformaciones
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
            Color que <span className="italic">respeta tu historia</span>
          </h2>
          <p className="text-ink-muted">
            Arrastra el slider para ver el antes y el después. Cada transformación se diseña en consulta.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {CASES.map((c) => (
            <Slider key={c.title} item={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
