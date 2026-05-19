import { PageHero } from "@/components/site/PageHero";
import { PageMeta } from "@/components/PageMeta";

export default function Privacy() {
  return (
    <>
      <PageMeta
        title="سياسة الخصوصية - شركة المنزل اللامع"
        description="سياسة الخصوصية وحماية بيانات العملاء في شركة المنزل اللامع."
        path="/privacy"
      />
      <PageHero title="سياسة الخصوصية" />
      <section className="mx-auto max-w-3xl px-4 py-12 space-y-5 leading-8 text-foreground/90">
        <p>نحن في شركة المنزل اللامع نلتزم بحماية خصوصية عملائنا والحفاظ على سرية بياناتهم الشخصية.</p>
        <h2 className="text-xl font-bold mt-6">جمع البيانات</h2>
        <p>نقوم بجمع البيانات الأساسية اللازمة لتقديم الخدمة مثل الاسم ورقم الهاتف والعنوان فقط.</p>
        <h2 className="text-xl font-bold mt-6">استخدام البيانات</h2>
        <p>تُستخدم بياناتك لتنسيق الخدمة والتواصل معك ولا يتم مشاركتها مع أي طرف ثالث.</p>
        <h2 className="text-xl font-bold mt-6">حماية البيانات</h2>
        <p>نستخدم أحدث وسائل الحماية لضمان أمان بياناتك.</p>
        <h2 className="text-xl font-bold mt-6">حقوقك</h2>
        <p>يحق لك طلب تعديل أو حذف بياناتك في أي وقت بالتواصل معنا.</p>
      </section>
    </>
  );
}
