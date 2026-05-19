import { Link } from "react-router-dom";
import { services } from "@/lib/site";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { PageMeta } from "@/components/PageMeta";
import { Sparkles } from "lucide-react";

export default function ServicesIndex() {
  return (
    <>
      <PageMeta
        title="خدمات التنظيف - شركة المنزل اللامع"
        description="تصفح جميع خدمات التنظيف التي نقدمها: تنظيف منازل، تنظيف عميق، بالبخار، خزانات، مسابح، مكاتب وأكثر."
        path="/services"
      />
      <PageHero title="خدماتنا" subtitle="باقة متكاملة من خدمات التنظيف الاحترافية للمنازل والمكاتب في الإمارات." />
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} className="group rounded-2xl border border-border bg-card p-6 transition hover:border-primary hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary-dark">
                <Sparkles className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold group-hover:text-primary-dark">{s.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.short}</p>
              <span className="mt-4 inline-block text-sm font-bold text-primary">التفاصيل ←</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
