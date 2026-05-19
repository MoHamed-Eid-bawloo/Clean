import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { PageMeta } from "@/components/PageMeta";

const items = [
  { t: "تنظيف مطبخ", d: "إزالة كاملة للدهون وتلميع الأجهزة." },
  { t: "تنظيف كنب بالبخار", d: "تعقيم كامل وتجديد المظهر." },
  { t: "تنظيف حمام", d: "تلميع وتعقيم احترافي." },
  { t: "تنظيف فيلا كاملة", d: "تنظيف عميق لجميع الغرف." },
  { t: "تنظيف خزان مياه", d: "تنظيف وتعقيم بشهادة معتمدة." },
  { t: "تنظيف زجاج واجهات", d: "تلميع بدون خدوش." },
];

export default function Gallery() {
  return (
    <>
      <PageMeta
        title="معرض الأعمال - قبل وبعد - شركة المنزل اللامع"
        description="شاهد نتائج تنظيف فعلية: صور قبل وبعد لأعمال التنظيف التي قمنا بها."
        path="/gallery"
      />
      <PageHero title="معرض الأعمال" subtitle="نتائج حقيقية من خدماتنا - قبل وبعد." />
      <section className="mx-auto max-w-7xl px-4 py-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <article key={it.t} className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="grid grid-cols-2">
              <div className="aspect-[4/3] bg-gradient-to-br from-muted to-secondary flex items-center justify-center text-sm text-muted-foreground">قبل #{i + 1}</div>
              <div className="aspect-[4/3] bg-gradient-to-br from-primary-soft to-accent flex items-center justify-center text-sm text-primary-dark font-bold">بعد #{i + 1}</div>
            </div>
            <div className="p-4">
              <h3 className="font-bold">{it.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{it.d}</p>
            </div>
          </article>
        ))}
      </section>
      <CtaBand title="جرب خدماتنا واحصل على نتائج مماثلة" />
    </>
  );
}
