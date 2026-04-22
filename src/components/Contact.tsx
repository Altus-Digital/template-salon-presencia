import { useState } from "react";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function Contact() {
  const { contact, business, reservations, services, team, integrations } = siteConfig;
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    stylist: "sin preferencia",
    date: "",
    time: "",
    notes: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg =
      `Hola ${business.name}, quiero reservar un ritual.%0A%0A` +
      `Nombre: ${form.name}%0A` +
      `Teléfono: ${form.phone}%0A` +
      `Servicio: ${form.service}%0A` +
      `Stylist: ${form.stylist}%0A` +
      `Fecha: ${form.date}%0A` +
      `Hora: ${form.time}%0A` +
      (form.notes ? `Notas: ${form.notes}` : "");
    window.open(`https://wa.me/${contact.whatsapp}?text=${msg}`, "_blank");
  }

  const input =
    "w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition";

  // fecha mínima = hoy
  const today = new Date().toISOString().slice(0, 10);

  // Flattened list of services for the dropdown
  const allServices = services.flatMap((cat) => cat.items.map((i) => `${cat.title} — ${i.name}`));

  return (
    <section id="reservar" className="py-24 bg-gradient-to-br from-brand via-brand-dark to-brand text-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
              Reserva tu ritual
            </span>
            <h2 className="font-display text-3xl md:text-4xl mb-4 tracking-tightest">
              Te esperamos <span className="italic">en el atelier</span>
            </h2>
            <p className="text-slate-300 leading-relaxed mb-8">
              {reservations.policyText}
            </p>

            <div className="space-y-4">
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition"
              >
                <div className="w-11 h-11 rounded-lg bg-accent text-white flex items-center justify-center">
                  <Icon name="whatsapp" className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">WhatsApp reservas</p>
                  <p className="font-semibold">{contact.whatsappDisplay}</p>
                </div>
              </a>
              {integrations.booking.freshaUrl && (
                <a
                  href={integrations.booking.freshaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition"
                >
                  <div className="w-11 h-11 rounded-lg bg-white/10 text-white flex items-center justify-center">
                    <Icon name="calendar" className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">Agenda en Fresha</p>
                    <p className="font-semibold">Ver disponibilidad en vivo</p>
                  </div>
                </a>
              )}
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition"
              >
                <div className="w-11 h-11 rounded-lg bg-white/10 text-white flex items-center justify-center">
                  <Icon name="phone" className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">Llámanos</p>
                  <p className="font-semibold">{contact.phone}</p>
                </div>
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white text-ink rounded-2xl p-7 shadow-2xl shadow-black/30"
          >
            <h3 className="font-display text-xl mb-5">Solicitar reserva</h3>
            <div className="space-y-3">
              <input
                required
                placeholder="Tu nombre"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={input}
              />
              <input
                required
                placeholder="Teléfono / WhatsApp"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={input}
              />
              <select
                required
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className={input}
              >
                <option value="">Selecciona un servicio</option>
                {allServices.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                value={form.stylist}
                onChange={(e) => setForm({ ...form, stylist: e.target.value })}
                className={input}
              >
                <option value="sin preferencia">Sin preferencia de stylist</option>
                {team.map((m) => (
                  <option key={m.slug} value={m.name}>{m.name} · {m.role}</option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={input}
                />
                <input
                  required
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className={input}
                />
              </div>
              <textarea
                placeholder="Ocasión, alergias, cabello coloreado previamente… (opcional)"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className={input + " resize-none"}
              />
              <button
                type="submit"
                className="w-full px-5 py-3.5 bg-accent hover:brightness-110 text-white font-semibold rounded-full transition inline-flex items-center justify-center gap-2 shadow-lg shadow-accent/30"
              >
                <Icon name="whatsapp" className="w-5 h-5" />
                Enviar por WhatsApp
              </button>
              <p className="text-xs text-ink-muted text-center">
                Te confirmamos disponibilidad en minutos. Política 24 hrs sin costo.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
