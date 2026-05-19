import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { PageMeta } from "@/components/PageMeta";
import { SITE } from "@/lib/site";
import { Award, Shield, Users, Sparkles } from "lucide-react";

export default function About() {
  return (
    <>
      <PageMeta
        title="من نحن - شركة المنزل اللامع"
        description="تعرف على شركة المنزل اللامع، خبرة أكثر من 10 سنوات في خدمات التنظيف الاحترافية في الإمارات."
        path="/about"
      />
      <PageHero title="من نحن" subtitle={`${SITE.name} - أكثر من 10 سنوات من الخبرة في خدمات التنظيف الاحترافية بالإمارات.`} />
      <section className="mx-auto max-w-4xl px-4 py-12 space-y-5 text-base leading-8 text-foreground/90">
        <p>تأسست شركة المنزل اللامع لتقديم خدمات تنظيف احترافية للمنازل والمكاتب والفلل في الإمارات العربية المتحدة، وعلى مدار سنوات نمت لتصبح واحدة من أكثر شركات التنظيف ثقة في الشارقة ودبي وعجمان.</p>
        <p>نؤمن أن النظافة ليست رفاهية بل ضرورة لصحة العائلة وراحة البال، لذلك نحرص على تقديم خدماتنا بأعلى معايير الجودة باستخدام أحدث المعدات وأكثر مواد التنظيف أماناً على البيئة والأطفال.</p>
        <p>يضم فريقنا أكثر من 50 خبير تنظيف مدربين على أحدث التقنيات في مجال التنظيف العميق والتعقيم بالبخار وتنظيف الخزانات والمسابح والواجهات الزجاجية.</p>
        <h2 className="mt-8 text-2xl font-bold">رؤيتنا</h2>
        <p>أن نكون الخيار الأول لكل عائلة وشركة في الإمارات تبحث عن خدمة تنظيف احترافية وموثوقة بأسعار عادلة.</p>
        <h2 className="mt-8 text-2xl font-bold">رسالتنا</h2>
        <p>توفير راحة البال لعملائنا من خلال تقديم خدمات تنظيف عالية الجودة، تنفذها أيدي محترفة بأحدث المعدات والمواد، مع الالتزام بأعلى معايير الأمان والاحترام.</p>
      </section>
      <section className="bg-primary-soft/40 py-14">
        <div className="mx-auto max-w-6xl px-4 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            { i: Award, t: "+10 سنوات", d: "خبرة في السوق الإماراتي" },
            { i: Users, t: "+5000 عميل", d: "ثقتهم وسام على صدورنا" },
            { i: Shield, t: "خدمة مرخصة", d: "ضمان كامل على كل عملية" },
            { i: Sparkles, t: "معدات حديثة", d: "أجهزة مستوردة من أوروبا" },
          ].map((f) => (
            <div key={f.t} className="rounded-2xl border border-border bg-card p-6 text-center">
              <f.i className="mx-auto mb-3 h-8 w-8 text-primary" />
              <div className="font-bold">{f.t}</div>
              <div className="text-sm text-muted-foreground mt-1">{f.d}</div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
