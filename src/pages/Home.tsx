import { Link } from "react-router-dom";
import { Phone, MessageCircle, Sparkles, ShieldCheck, Clock, Award, CheckCircle2, Star } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { SITE, services, areas } from "@/lib/site";
import { CtaBand } from "@/components/site/CtaBand";
import { PageMeta } from "@/components/PageMeta";

export default function Home() {
  return (
    <>
      <PageMeta
        title={`${SITE.name} - أفضل شركة تنظيف في الشارقة ودبي وعجمان`}
        description="شركة المنزل اللامع: خدمات تنظيف منازل وفلل ومكاتب وتنظيف عميق وبالبخار وتنظيف خزانات ومسابح في الإمارات. اتصل الآن للحصول على عرض سعر مجاني."
        path="/"
      />
      <section className="relative overflow-hidden bg-gradient-to-bl from-primary-soft via-background to-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:py-20 lg:grid-cols-2 lg:items-center">
          <div className="text-center lg:text-right">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary-dark">
              <Sparkles className="h-3.5 w-3.5" /> خدمات تنظيف احترافية في الإمارات
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-primary-dark md:text-5xl">
              نظافة احترافية لمنزلك ومكتبك في الشارقة ودبي وعجمان
            </h1>
            <p className="mt-5 text-base leading-8 text-muted-foreground md:text-lg">
              وفّر وقتك واترك التنظيف لخبراء {SITE.nameShort}. تنظيف عميق، تعقيم بالبخار،
              وفريق مدرب على أعلى مستوى يصلك في نفس اليوم.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-end">
              <a href={SITE.whatsappUrl} className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-6 py-3 text-base font-bold text-whatsapp-foreground shadow-md hover:opacity-90">
                <MessageCircle className="h-5 w-5" /> واتساب الآن
              </a>
              <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-bold text-primary-foreground shadow-md hover:bg-primary-dark">
                <Phone className="h-5 w-5" /> اتصل: {SITE.phone}
              </a>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
              {["خدمة 7 أيام", "أسعار مناسبة", "فريق مدرب", "ضمان الجودة"].map((t) => (
                <li key={t} className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img src={heroImg} alt="فريق تنظيف احترافي في الإمارات" width={1536} height={1024} className="aspect-[3/2] w-full rounded-2xl object-cover shadow-xl" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-primary-soft/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
          {[
            { n: "+5000", t: "عميل سعيد" },
            { n: "+10", t: "سنوات خبرة" },
            { n: "+30", t: "منطقة خدمة" },
            { n: "24/7", t: "خدمة العملاء" },
          ].map((s) => (
            <div key={s.t} className="text-center">
              <div className="text-2xl font-extrabold text-primary-dark md:text-4xl">{s.n}</div>
              <div className="text-sm text-muted-foreground">{s.t}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold md:text-4xl">خدمات التنظيف التي نقدمها</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            خدمات شاملة لكل احتياجاتك في التنظيف بأيدي محترفين وأحدث المعدات.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} className="group rounded-2xl border border-border bg-card p-6 transition hover:border-primary hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary-dark">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold group-hover:text-primary-dark">{s.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.short}</p>
              <span className="mt-4 inline-block text-sm font-bold text-primary">اقرأ المزيد ←</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-primary-soft/40 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold md:text-4xl">لماذا تختار {SITE.nameShort}؟</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { i: ShieldCheck, t: "موثوقية وأمان", d: "فريق موثق ومرخص يعمل بكامل معايير السلامة." },
              { i: Clock, t: "سرعة الاستجابة", d: "نصلك في نفس اليوم بأي وقت تختاره." },
              { i: Award, t: "جودة عالية", d: "نتائج تنظيف مضمونة أو إعادة الخدمة مجاناً." },
              { i: Sparkles, t: "معدات حديثة", d: "أجهزة بخار ومواد آمنة على الأسرة." },
            ].map((f) => (
              <div key={f.t} className="rounded-2xl border border-border bg-card p-6 text-center">
                <f.i className="mx-auto mb-3 h-8 w-8 text-primary" />
                <h3 className="font-bold">{f.t}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="mb-10 text-center text-2xl font-bold md:text-4xl">كيف تعمل خدمتنا؟</h2>
        <ol className="grid gap-5 md:grid-cols-4">
          {[
            { t: "تواصل معنا", d: "واتساب أو اتصال هاتفي بسيط." },
            { t: "احجز موعدك", d: "اختر الوقت المناسب لك." },
            { t: "ينفذ الفريق", d: "خدمة احترافية في موعدها." },
            { t: "استمتع بالنتيجة", d: "نظافة لامعة وضمان الجودة." },
          ].map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">{i + 1}</div>
              <h3 className="font-bold">{s.t}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="mb-3 text-center text-2xl font-bold md:text-4xl">مناطق الخدمة</h2>
        <p className="mb-10 text-center text-muted-foreground">نخدم جميع مناطق الشارقة ودبي وعجمان.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { ...areas.sharjah, link: "/cleaning-company-sharjah" },
            { ...areas.dubai, link: "/cleaning-company-dubai" },
            { ...areas.ajman, link: "/cleaning-company-ajman" },
          ].map((a) => (
            <div key={a.slug} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-lg font-bold text-primary-dark">شركة تنظيف في {a.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {a.list.slice(0, 8).map((x) => <span key={x} className="rounded-full bg-primary-soft px-3 py-1 text-xs">{x}</span>)}
              </div>
              <Link to={a.link} className="mt-4 inline-block text-sm font-bold text-primary">اكتشف المزيد ←</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-soft/40 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-10 text-center text-2xl font-bold md:text-4xl">آراء عملائنا</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { n: "أم محمد", c: "الشارقة - المجاز", t: "خدمة رائعة وسرعة في التنفيذ. المنزل أصبح كأنه جديد!" },
              { n: "أبو خالد", c: "دبي - النهدة", t: "فريق محترم ومدرب. أنصح بالتعامل معهم." },
              { n: "سارة أحمد", c: "عجمان - النعيمية", t: "تنظيف بالبخار ممتاز ورائحة منعشة في كل البيت." },
            ].map((r) => (
              <div key={r.n} className="rounded-2xl border border-border bg-card p-6">
                <div className="mb-3 flex gap-0.5 text-yellow-500">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
                <p className="leading-8 text-foreground/90">"{r.t}"</p>
                <div className="mt-4 text-sm font-bold">{r.n}</div>
                <div className="text-xs text-muted-foreground">{r.c}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="mb-5 text-2xl font-bold">شركة تنظيف رائدة في الإمارات</h2>
        <div className="space-y-4 text-base leading-8 text-foreground/85">
          <p>تعتبر شركة المنزل اللامع من أفضل شركات التنظيف في الإمارات العربية المتحدة، حيث نقدم باقة متكاملة من خدمات التنظيف الاحترافية للمنازل والفلل والشقق والمكاتب والمحلات التجارية في الشارقة ودبي وعجمان.</p>
          <p>نتميز بفريق عمل مدرب على أعلى مستوى، ومعدات تنظيف حديثة ومستوردة، ومواد تعقيم آمنة وصديقة للبيئة. خدماتنا تشمل تنظيف المنازل، التنظيف العميق، التنظيف بالبخار، تنظيف المطابخ، تنظيف المكاتب، تنظيف خزانات المياه، تنظيف المسابح، تنظيف الواجهات الزجاجية، وتنظيف ما بعد التشطيب.</p>
          <p>هدفنا الأول هو رضاك التام، لذلك نوفر ضمان الجودة على جميع خدماتنا، مع إمكانية إعادة الخدمة مجاناً في حال عدم رضاك عن النتيجة. تواصل معنا الآن عبر واتساب أو الهاتف للحصول على عرض سعر مجاني خلال دقائق.</p>
        </div>
      </section>
    </>
  );
}
