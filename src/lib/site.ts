export const SITE = {
  name: "شركة المنزل اللامع",
  nameShort: "المنزل اللامع",
  brandEn: "Bright Home Cleaning",
  phone: "0509800915",
  phoneIntl: "+971509800915",
  whatsappUrl: "https://wa.me/971509800915",
  tagline: "خدمات تنظيف احترافية في الإمارات",
};

export const services = [
  { slug: "house-cleaning", title: "تنظيف المنازل", short: "تنظيف شامل وعميق لجميع غرف المنزل بأيدي محترفين." },
  { slug: "deep-cleaning", title: "التنظيف العميق", short: "إزالة كاملة للأتربة والبقع والدهون من كل الزوايا." },
  { slug: "steam-cleaning", title: "التنظيف بالبخار", short: "تعقيم احترافي بالبخار للأرضيات والكنب والسجاد." },
  { slug: "kitchen-cleaning", title: "تنظيف المطابخ", short: "تنظيف الدهون والمواقد والشفاطات بالبخار." },
  { slug: "office-cleaning", title: "تنظيف المكاتب", short: "خدمة دورية للمكاتب والشركات بأسعار تنافسية." },
  { slug: "water-tank-cleaning", title: "تنظيف خزانات المياه", short: "تنظيف وتعقيم خزانات المياه مع شهادة معتمدة." },
  { slug: "swimming-pool-cleaning", title: "تنظيف المسابح", short: "صيانة وتنظيف وتعقيم حمامات السباحة." },
  { slug: "post-construction-cleaning", title: "تنظيف ما بعد التشطيب", short: "إزالة مخلفات البناء وتلميع كامل قبل التسليم." },
  { slug: "glass-cleaning", title: "تنظيف الزجاج والواجهات", short: "تلميع الواجهات الزجاجية والنوافذ الخارجية." },
];

export const areas = {
  sharjah: {
    title: "الشارقة",
    slug: "sharjah",
    list: ["المجاز 1","المجاز 2","المجاز 3","أبو شغارة","القاسمية","البطينة","القليعة","الروضة","اليرموك","حلوان","النهدة 1","الصحارى","التعاون","الخان","الممزر","المويلح","الخالدية","الرقة"],
  },
  dubai: {
    title: "دبي",
    slug: "dubai",
    list: ["النهدة 1","النهدة 2","القصيص","مردف","الراشدية","الممزر","أبو هيل"],
  },
  ajman: {
    title: "عجمان",
    slug: "ajman",
    list: ["النعيمية 1","النعيمية 2","النعيمية 3","الراشدية","الياسمين"],
  },
};

export const navLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/services", label: "خدماتنا" },
  { to: "/hourly-cleaning", label: "تنظيف بالساعة" },
  { to: "/areas", label: "مناطق الخدمة" },
  { to: "/gallery", label: "معرض الأعمال" },
  { to: "/offers", label: "العروض" },
  { to: "/about", label: "من نحن" },
  { to: "/faq", label: "الأسئلة الشائعة" },
  { to: "/contact", label: "تواصل معنا" },
];
