import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { PageMeta } from "@/components/PageMeta";
import { Tag, Percent, Gift } from "lucide-react";

const offers = [
  { i: Percent, t: "خصم 20% على التنظيف العميق", d: "للحجوزات هذا الشهر فقط في الشارقة ودبي وعجمان." },
  { i: Gift, t: "تنظيف بالبخار مجاني للكنب", d: "عند حجز خدمة تنظيف منزل كاملة." },
  { i: Tag, t: "باقة شهرية بسعر مميز", d: "4 زيارات تنظيف شهرية بسعر زيارتين." },
  { i: Percent, t: "خصم 15% للعقود السنوية", d: "للمكاتب والشركات." },
];

export default function Offers() {
  return (
    <>
      <PageMeta
        title="العروض والخصومات - شركة المنزل اللامع"
        description="عروض وخصومات حصرية على خدمات التنظيف. باقات شهرية وعروض موسمية."
        path="/offers"
      />
      <PageHero title="العروض والخصومات" subtitle="استفد من عروضنا الحصرية على خدمات التنظيف." />
      <section className="mx-auto max-w-6xl px-4 py-12 grid gap-5 md:grid-cols-2">
        {offers.map((o) => (
          <div key={o.t} className="rounded-2xl border-2 border-primary bg-card p-6">
            <o.i className="mb-3 h-10 w-10 text-primary" />
            <h2 className="text-xl font-bold">{o.t}</h2>
            <p className="mt-2 text-muted-foreground leading-7">{o.d}</p>
          </div>
        ))}
      </section>
      <CtaBand title="احجز عرضك المفضل الآن" subtitle="العروض لفترة محدودة - لا تفوت الفرصة!" />
    </>
  );
}
