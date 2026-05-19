import { useParams } from "react-router-dom";
import { serviceContents } from "@/lib/serviceContent";
import { ServicePage } from "@/components/site/ServicePage";
import { PageMeta } from "@/components/PageMeta";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const c = slug ? serviceContents[slug] : undefined;

  if (!c) {
    return <div className="p-20 text-center">الخدمة غير موجودة</div>;
  }

  return (
    <>
      <PageMeta
        title={`${c.title} - شركة المنزل اللامع`}
        description={c.intro}
        path={`/services/${slug}`}
      />
      <ServicePage c={c} />
    </>
  );
}
