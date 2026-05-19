import { Link } from "react-router-dom";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { PageMeta } from "@/components/PageMeta";
import { areas } from "@/lib/site";
import { MapPin } from "lucide-react";

export default function Areas() {
  const blocks = [
    { ...areas.sharjah, link: "/cleaning-company-sharjah" },
    { ...areas.dubai, link: "/cleaning-company-dubai" },
    { ...areas.ajman, link: "/cleaning-company-ajman" },
  ];
  return (
    <>
      <PageMeta
        title="مناطق الخدمة - شركة المنزل اللامع"
        description="نخدم جميع مناطق الشارقة ودبي وعجمان. تعرف على قائمة المناطق التي نغطيها."
        path="/areas"
      />
      <PageHero title="مناطق الخدمة" subtitle="نصل إلى منزلك أو مكتبك في أي منطقة في الشارقة ودبي وعجمان." />
      <section className="mx-auto max-w-7xl px-4 py-12 grid gap-6 md:grid-cols-3">
        {blocks.map((b) => (
          <div key={b.slug} className="rounded-2xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold text-primary-dark"><MapPin className="h-5 w-5" /> {b.title}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {b.list.map((a) => <li key={a} className="rounded-md bg-primary-soft px-3 py-2">{a}</li>)}
            </ul>
            <Link to={b.link} className="mt-4 inline-block text-sm font-bold text-primary">شركة تنظيف في {b.title} ←</Link>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
