import { Link } from "react-router-dom";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { PageMeta } from "@/components/PageMeta";
import { Clock, Users, Sparkles, MapPin, CheckCircle2 } from "lucide-react";

const hourlyServices = [
  { slug: "hourly-maids", title: "شغالات تنظيف بالساعة", desc: "شغالات مدربات لتنظيف المنزل بسرعة واحترافية.", icon: Users },
  { slug: "hourly-workers", title: "عمال نظافة بالساعة", desc: "عمال رجاليون للأعمال الشاقة والفلل الكبيرة.", icon: Users },
  { slug: "filipina-maids", title: "عاملات فلبينيات بالساعة", desc: "عاملات فلبينيات مدربات على نظام الفنادق.", icon: Sparkles },
  { slug: "hourly-cleaning-sharjah", title: "تنظيف بالساعة الشارقة", desc: "خدمة سريعة في جميع مناطق الشارقة.", icon: MapPin },
  { slug: "hourly-cleaning-ajman", title: "تنظيف بالساعة عجمان", desc: "تغطية كاملة لمناطق عجمان.", icon: MapPin },
];

export default function HourlyCleaning() {
  return (
    <>
      <PageMeta
        title="تنظيف بالساعة في الإمارات - شركة المنزل اللامع"
        description="خدمة تنظيف بالساعة في الشارقة ودبي وعجمان. شغالات وعاملات فلبينيات وعمال نظافة بأسعار تبدأ من 25 درهم للساعة."
        path="/hourly-cleaning"
      />
      <PageHero
        title="تنظيف بالساعة في الإمارات"
        subtitle="احجز شغالات وعمال نظافة بالساعة في الشارقة ودبي وعجمان بأسعار تبدأ من 25 درهم للساعة. خدمة فورية في نفس اليوم."
      />
      <section className="mx-auto max-w-5xl px-4 py-12 space-y-5 text-base leading-8 text-foreground/90">
        <p>
          تعتبر خدمة <strong>التنظيف بالساعة</strong> من أكثر الخدمات طلباً في الإمارات، حيث توفر لك المرونة الكاملة في اختيار عدد الساعات والمهام المطلوبة دون الالتزام بعقود طويلة. في شركة المنزل اللامع نقدم لك أفضل خدمة تنظيف بالساعة في الشارقة ودبي وعجمان بأسعار تنافسية وعمالة مدربة على أعلى مستوى.
        </p>
        <p>
          سواء كنت تحتاج إلى شغالة بالساعة لتنظيف المنزل، أو عاملة فلبينية محترفة لترتيب الفيلا، أو عامل نظافة رجالي للأعمال الشاقة، فلدينا الحل المناسب لك. كل ما عليك تحديد عدد الساعات ونوع المهمة، وسنرسل لك أفضل العمالة المتاحة خلال أقل من ساعة.
        </p>
      </section>
      <section className="bg-primary-soft/40 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">خدمات التنظيف بالساعة</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {hourlyServices.map((s) => {
              const Icon = s.icon;
              return (
                <Link key={s.slug} to={`/services/${s.slug}`} className="group rounded-2xl border border-border bg-card p-6 transition hover:border-primary hover:shadow-md">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary-dark">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold group-hover:text-primary-dark">{s.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.desc}</p>
                  <span className="mt-4 inline-block text-sm font-bold text-primary">التفاصيل ←</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">مميزات خدمة التنظيف بالساعة</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {[
            "مرونة كاملة في اختيار عدد الساعات من 2 إلى 8 ساعات.",
            "أسعار تنافسية تبدأ من 25 درهم للساعة الواحدة.",
            "عمالة مدربة وحاصلة على بطاقة صحية معتمدة.",
            "إمكانية الحجز اليومي أو الأسبوعي أو الشهري.",
            "وصول فوري في نفس اليوم خلال ساعة من الحجز.",
            "ضمان كامل واستبدال فوري في حال عدم الرضا.",
            "خدمة على مدار الأسبوع بما في ذلك العطلات.",
            "حجز سهل عبر واتساب أو الاتصال المباشر.",
          ].map((b) => (
            <li key={b} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <span className="leading-7">{b}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-primary-soft/40 py-14">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <Clock className="mx-auto mb-4 h-10 w-10 text-primary" />
          <h2 className="mb-4 text-2xl font-bold md:text-3xl">كم سعر الساعة؟</h2>
          <p className="mx-auto max-w-3xl leading-8 text-foreground/90">
            الأسعار تختلف حسب نوع العمالة وعدد الساعات والمنطقة. تبدأ أسعارنا من <strong>25 درهم للساعة</strong> للشغالات العاديات، ومن <strong>30 درهم</strong> للعمال الرجاليين، ومن <strong>35 درهم</strong> للعاملات الفلبينيات. تواصل معنا للحصول على عرض سعر مخصص حسب احتياجك.
          </p>
        </div>
      </section>
      <CtaBand title="احجز خدمة التنظيف بالساعة الآن" subtitle="نصلك خلال ساعة في الشارقة ودبي وعجمان." />
    </>
  );
}
