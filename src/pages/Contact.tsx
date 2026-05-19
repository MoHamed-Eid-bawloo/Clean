import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { PageMeta } from "@/components/PageMeta";
import { SITE } from "@/lib/site";
import { Phone, MessageCircle, MapPin, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <>
      <PageMeta
        title="تواصل معنا - شركة المنزل اللامع"
        description="اتصل بشركة المنزل اللامع لطلب خدمة تنظيف في الشارقة ودبي وعجمان. خدمة عملاء 24/7."
        path="/contact"
      />
      <PageHero title="تواصل معنا" subtitle="نحن في خدمتك على مدار الساعة. تواصل معنا عبر القنوات أدناه واحصل على عرض سعر فوري." />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-5 md:grid-cols-2">
          <a href={`tel:${SITE.phone}`} className="rounded-2xl border border-border bg-card p-8 text-center hover:border-primary hover:shadow-md transition">
            <Phone className="mx-auto mb-3 h-10 w-10 text-primary" />
            <h2 className="text-xl font-bold">اتصل بنا</h2>
            <p className="mt-2 text-2xl font-extrabold text-primary-dark">{SITE.phone}</p>
            <p className="mt-1 text-sm text-muted-foreground">متاح 24/7</p>
          </a>
          <a href={SITE.whatsappUrl} className="rounded-2xl border border-border bg-card p-8 text-center hover:border-primary hover:shadow-md transition">
            <MessageCircle className="mx-auto mb-3 h-10 w-10 text-whatsapp" />
            <h2 className="text-xl font-bold">واتساب</h2>
            <p className="mt-2 text-base text-muted-foreground">احصل على رد فوري</p>
            <span className="mt-3 inline-block rounded-md bg-whatsapp px-4 py-2 text-sm font-bold text-whatsapp-foreground">بدء المحادثة</span>
          </a>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6">
            <MapPin className="mb-2 h-6 w-6 text-primary" />
            <h3 className="font-bold">العنوان</h3>
            <p className="text-sm text-muted-foreground mt-1">الشارقة - الإمارات العربية المتحدة</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <Mail className="mb-2 h-6 w-6 text-primary" />
            <h3 className="font-bold">البريد الإلكتروني</h3>
            <p className="text-sm text-muted-foreground mt-1">info@bright-home.ae</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <Clock className="mb-2 h-6 w-6 text-primary" />
            <h3 className="font-bold">ساعات العمل</h3>
            <p className="text-sm text-muted-foreground mt-1">طوال أيام الأسبوع 7 صباحاً - 11 مساءً</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
