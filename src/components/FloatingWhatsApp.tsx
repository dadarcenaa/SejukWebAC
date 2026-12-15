import { MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsAppLink } from "@/data/site-config";

export function FloatingWhatsApp() {
  const waHref = buildWhatsAppLink(
    `Halo ${siteConfig.brandName}, saya mau tanya jadwal dan estimasi cuci/servis AC.`
  );

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp dengan teknisi SejukPro"
      className="fixed bottom-5 right-5 z-30 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition-transform hover:scale-105 hover:bg-emerald-700"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">Chat WhatsApp</span>
    </a>
  );
}
