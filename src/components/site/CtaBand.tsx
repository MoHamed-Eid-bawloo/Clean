import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

export function CtaBand({ title, subtitle }: { title?: string; subtitle?: string }) {
  return (
    <section className="my-16 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center md:flex-row md:justify-between md:text-right">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">{title ?? "احجز خدمة التنظيف الآن"}</h2>
          <p className="mt-2 text-primary-foreground/90">{subtitle ?? "تواصل معنا للحصول على عرض سعر مجاني خلال دقائق."}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={SITE.whatsappUrl} className="inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp px-6 py-3 text-base font-bold text-whatsapp-foreground">
            <MessageCircle className="h-5 w-5" /> واتساب الآن
          </a>
          <a href={`tel:${SITE.phone}`} className="inline-flex items-center justify-center gap-2 rounded-lg bg-background px-6 py-3 text-base font-bold text-primary-dark">
            <Phone className="h-5 w-5" /> اتصل الآن
          </a>
        </div>
      </div>
    </section>
  );
}
