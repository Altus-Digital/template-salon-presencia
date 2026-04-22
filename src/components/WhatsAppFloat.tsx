import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function WhatsAppFloat() {
  const { contact } = siteConfig;
  return (
    <a
      href={`https://wa.me/${contact.whatsapp}?text=Hola,%20quiero%20reservar%20un%20ritual`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 w-14 h-14 bg-[#25D366] hover:brightness-110 text-white rounded-full shadow-2xl shadow-green-600/40 flex items-center justify-center transition-transform hover:scale-105"
      aria-label="Contactar por WhatsApp"
    >
      <Icon name="whatsapp" className="w-7 h-7" />
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-40 animate-ping" />
    </a>
  );
}
