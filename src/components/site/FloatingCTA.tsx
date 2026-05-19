import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

export function FloatingCTA() {
  return (
    <>
      {/* Floating WhatsApp - all devices */}
      <a
        href={SITE.whatsappUrl}
        target="_blank"
        rel="noopener"
        aria-label="تواصل عبر واتساب"
        className="fixed bottom-20 left-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg hover:scale-105 transition-transform md:bottom-6"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
      {/* Sticky call - mobile only */}
      <a
        href={`tel:${SITE.phone}`}
        className="fixed bottom-0 right-0 left-0 z-40 flex items-center justify-center gap-2 bg-primary py-3 text-base font-bold text-primary-foreground shadow-lg md:hidden"
      >
        <Phone className="h-5 w-5" /> اتصل الآن: {SITE.phone}
      </a>
    </>
  );
}
