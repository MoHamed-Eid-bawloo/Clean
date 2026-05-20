import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const fabClass =
  "flex h-14 w-14 items-center justify-center rounded-full shadow-[0_6px_24px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export function FloatingCTA() {
  return (
    <div
      className="fixed bottom-6 left-4 z-50 flex items-center gap-3 sm:gap-4 md:bottom-8"
      role="group"
      aria-label="أزرار التواصل السريع"
    >
      <a
        href={`tel:${SITE.phone}`}
        aria-label={`اتصل الآن: ${SITE.phone}`}
        className={cn(fabClass, "bg-primary text-primary-foreground hover:bg-primary-dark")}
      >
        <Phone className="h-7 w-7" strokeWidth={2.25} aria-hidden />
      </a>
      <a
        href={SITE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className={cn(fabClass, "bg-whatsapp text-whatsapp-foreground hover:opacity-90")}
      >
        <MessageCircle className="h-7 w-7" strokeWidth={2.25} aria-hidden />
      </a>
    </div>
  );
}
