import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin, Mail } from "lucide-react";
import { SITE, services, areas } from "@/lib/site";
import { Logo } from "@/components/site/Logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-primary-soft/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo link={false} className="mb-4" imgClassName="h-24 max-w-[420px] sm:h-28 sm:max-w-[500px] md:h-32 md:max-w-[560px]" />
          <p className="text-sm leading-7 text-muted-foreground">
            شركة متخصصة في تقديم خدمات التنظيف الاحترافية للمنازل والمكاتب والفلل في الشارقة ودبي وعجمان،
            باستخدام أحدث المعدات وفريق عمل مدرب على أعلى مستوى.
          </p>
          <div className="mt-4 flex gap-2">
            <a href={SITE.whatsappUrl} className="inline-flex items-center gap-2 rounded-md bg-whatsapp px-3 py-2 text-sm font-semibold text-whatsapp-foreground">
              <MessageCircle className="h-4 w-4" /> واتساب
            </a>
            <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">
              <Phone className="h-4 w-4" /> اتصل
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-base font-bold">روابط سريعة</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-primary-dark">الرئيسية</Link></li>
            <li><Link to="/about" className="hover:text-primary-dark">من نحن</Link></li>
            <li><Link to="/services" className="hover:text-primary-dark">خدماتنا</Link></li>
            <li><Link to="/gallery" className="hover:text-primary-dark">معرض الأعمال</Link></li>
            <li><Link to="/offers" className="hover:text-primary-dark">العروض والخصومات</Link></li>
            <li><Link to="/faq" className="hover:text-primary-dark">الأسئلة الشائعة</Link></li>
            <li><Link to="/contact" className="hover:text-primary-dark">تواصل معنا</Link></li>
            <li><Link to="/privacy" className="hover:text-primary-dark">سياسة الخصوصية</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-base font-bold">خدماتنا</h4>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="hover:text-primary-dark">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-base font-bold">مناطق الخدمة</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/cleaning-company-sharjah" className="hover:text-primary-dark">شركة تنظيف بالشارقة</Link></li>
            <li><Link to="/cleaning-company-dubai" className="hover:text-primary-dark">شركة تنظيف بدبي</Link></li>
            <li><Link to="/cleaning-company-ajman" className="hover:text-primary-dark">شركة تنظيف بعجمان</Link></li>
            <li><Link to="/areas" className="hover:text-primary-dark">جميع المناطق</Link></li>
          </ul>
          <h4 className="mt-6 mb-3 text-base font-bold">تواصل معنا</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> {SITE.phone}</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> info@bright-home.ae</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> الشارقة، الإمارات</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border bg-background/60 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm leading-7 text-muted-foreground">
          <p className="mb-3">
            {SITE.name} - أفضل شركة تنظيف منازل وشقق وفلل ومكاتب في الإمارات. نقدم خدمات التنظيف العميق
            والتنظيف بالبخار وتنظيف الخزانات والمسابح في الشارقة ودبي وعجمان وجميع إمارات الدولة بأسعار
            مناسبة وجودة عالية.
          </p>
          <p>© {new Date().getFullYear()} {SITE.name}. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
