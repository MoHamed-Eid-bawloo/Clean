import { Link } from "react-router-dom";
import { PageHero } from "./PageHero";
import { CtaBand } from "./CtaBand";
import { services } from "@/lib/site";
import { CheckCircle2, MapPin } from "lucide-react";

export function CityPage({
  city,
  intro,
  bodyParas,
  areasList,
}: {
  city: string;
  intro: string;
  bodyParas: string[];
  areasList: string[];
}) {
  return (
    <>
      <PageHero title={`شركة تنظيف في ${city}`} subtitle={intro} />
      <section className="mx-auto max-w-5xl px-4 py-12 space-y-5 text-base leading-8 text-foreground/90">
        {bodyParas.map((p, i) => <p key={i}>{p}</p>)}
      </section>

      <section className="bg-primary-soft/40 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-6 text-center text-2xl font-bold md:text-3xl">خدماتنا في {city}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="rounded-xl border border-border bg-card p-5 hover:border-primary hover:shadow-md transition">
                <h3 className="font-bold text-primary-dark">{s.title} في {city}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-6 text-center text-2xl font-bold md:text-3xl">المناطق التي نخدمها في {city}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {areasList.map((a) => (
            <li key={a} className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3">
              <MapPin className="h-4 w-4 text-primary" /> <span>تنظيف منازل {a}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-primary-soft/40 py-14">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-6 text-center text-2xl font-bold">لماذا نحن الأفضل في {city}؟</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {[
              `أسرع شركة تنظيف وصولاً لمنزلك في ${city}.`,
              "فريق مدرب يتحدث العربية ويفهم احتياجاتك.",
              "أسعار مناسبة وعروض دورية مميزة.",
              "ضمان كامل على جودة الخدمة.",
              "خدمات تنظيف عميق وبالبخار.",
              "إمكانية الحجز عبر واتساب أو الهاتف.",
            ].map((b) => (
              <li key={b} className="flex items-start gap-2 rounded-xl bg-card border border-border p-4">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" /><span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={`احجز خدمة تنظيف في ${city} الآن`} />
    </>
  );
}


