import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { PageMeta } from "@/components/PageMeta";
import { GalleryLightbox } from "@/components/site/GalleryLightbox";
import { cn } from "@/lib/utils";

const galleryModules = import.meta.glob<string>("../assets/gallery-*.jpeg", {
  eager: true,
  import: "default",
});

const galleryImages = Object.keys(galleryModules)
  .sort((a, b) => a.localeCompare(b))
  .map((key) => galleryModules[key]);

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <PageMeta
        title="معرض الأعمال - شركة المنزل اللامع"
        description="شاهد صور من أعمال التنظيف التي قمنا بها في الشارقة ودبي وعجمان."
        path="/gallery"
      />
      <PageHero title="معرض الأعمال" subtitle="صور من أعمالنا الفعلية." />
      <section className="mx-auto max-w-7xl px-4 py-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {galleryImages.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setLightboxIndex(i)}
            className={cn(
              "group overflow-hidden rounded-2xl border border-border bg-card shadow-sm text-start",
              "cursor-zoom-in transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            )}
            aria-label={`عرض صورة ${i + 1}`}
          >
            <img
              src={src}
              alt={`صورة ${i + 1} من معرض الأعمال`}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </section>

      <GalleryLightbox
        images={galleryImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <CtaBand title="جرب خدماتنا واحصل على نتائج مماثلة" />
    </>
  );
}
