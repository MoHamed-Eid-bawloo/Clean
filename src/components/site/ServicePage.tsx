import { Link } from "react-router-dom";
import { CheckCircle2, Sparkles, Shield, Clock, Award, Users } from "lucide-react";
import { PageHero } from "./PageHero";
import { CtaBand } from "./CtaBand";
import { services, areas, SITE } from "@/lib/site";

export interface ServiceContent {
  slug: string;
  title: string;
  intro: string;
  benefits: string[];
  steps: { title: string; desc: string }[];
  equipment: string[];
  faqs: { q: string; a: string }[];
  longBody: string[];
}

export function ServicePage({ c }: { c: ServiceContent }) {
  const others = services.filter((s) => s.slug !== c.slug).slice(0, 6);
  return (
    <>
      <PageHero title={c.title} subtitle={c.intro} />
      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="prose-rtl space-y-5 text-base leading-8 text-foreground/90">
          {c.longBody.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      <section className="bg-primary-soft/40 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">مميزات خدمة {c.title}</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {c.benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <span className="leading-7">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">خطوات العمل</h2>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {c.steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-border bg-card p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">{i + 1}</div>
              <h3 className="mb-2 font-bold">{s.title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-primary-soft/40 py-14">
        <div className="mx-auto max-w-6xl px-4 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-5 text-2xl font-bold">المعدات والمواد المستخدمة</h2>
            <ul className="space-y-3">
              {c.equipment.map((e) => (
                <li key={e} className="flex items-start gap-2"><Sparkles className="mt-1 h-4 w-4 shrink-0 text-primary" /><span>{e}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-5 text-2xl font-bold">لماذا تختار {SITE.nameShort}؟</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-2"><Shield className="mt-1 h-5 w-5 text-primary" /><span>فريق مدرب وموثوق وحاصل على شهادات معتمدة.</span></li>
              <li className="flex items-start gap-2"><Clock className="mt-1 h-5 w-5 text-primary" /><span>التزام بالمواعيد وسرعة الاستجابة على مدار الأسبوع.</span></li>
              <li className="flex items-start gap-2"><Award className="mt-1 h-5 w-5 text-primary" /><span>جودة عالية ومواد تنظيف آمنة وصديقة للبيئة.</span></li>
              <li className="flex items-start gap-2"><Users className="mt-1 h-5 w-5 text-primary" /><span>أكثر من 5000 عميل سعيد في الإمارات.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title={`احجز خدمة ${c.title} الآن`} subtitle="نصلك في نفس اليوم في الشارقة ودبي وعجمان." />

      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">الأسئلة الشائعة</h2>
        <div className="space-y-4">
          {c.faqs.map((f) => (
            <details key={f.q} className="group rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer list-none font-bold text-primary-dark">{f.q}</summary>
              <p className="mt-3 leading-8 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-primary-soft/40 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-6 text-center text-2xl font-bold">مناطق الخدمة</h2>
          <div className="flex flex-wrap justify-center gap-2 text-sm">
            {[...areas.sharjah.list, ...areas.dubai.list, ...areas.ajman.list].map((a) => (
              <span key={a} className="rounded-full border border-border bg-card px-3 py-1">{a}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-6 text-center text-2xl font-bold">خدمات أخرى قد تهمك</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {others.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} className="rounded-xl border border-border bg-card p-5 transition hover:border-primary hover:shadow-md">
              <h3 className="font-bold text-primary-dark">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
