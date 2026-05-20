import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

type GalleryLightboxProps = {
  images: string[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

const ANIMATION_MS = 280;

export function GalleryLightbox({ images, activeIndex, onClose, onNavigate }: GalleryLightboxProps) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [slideDir, setSlideDir] = useState<"next" | "prev" | null>(null);

  const isOpen = activeIndex !== null;
  const currentIndex = activeIndex ?? 0;
  const hasMultiple = images.length > 1;

  const close = useCallback(() => {
    setVisible(false);
    window.setTimeout(() => {
      onClose();
      setMounted(false);
      setSlideDir(null);
    }, ANIMATION_MS);
  }, [onClose]);

  const goTo = useCallback(
    (index: number, direction: "next" | "prev") => {
      if (!hasMultiple) return;
      setSlideDir(direction);
      onNavigate(index);
    },
    [hasMultiple, onNavigate],
  );

  const goNext = useCallback(() => {
    goTo((currentIndex + 1) % images.length, "next");
  }, [currentIndex, goTo, images.length]);

  const goPrev = useCallback(() => {
    goTo((currentIndex - 1 + images.length) % images.length, "prev");
  }, [currentIndex, goTo, images.length]);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    setVisible(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") goNext();
      if (e.key === "ArrowRight") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close, goNext, goPrev]);

  useEffect(() => {
    if (!slideDir) return;
    const timer = window.setTimeout(() => setSlideDir(null), ANIMATION_MS);
    return () => window.clearTimeout(timer);
  }, [currentIndex, slideDir]);

  if (!mounted || activeIndex === null) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="معرض الصور"
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10",
        "transition-opacity duration-300 ease-out",
        visible ? "opacity-100" : "opacity-0",
      )}
      onClick={close}
    >
      <div
        className={cn(
          "absolute inset-0 bg-black/70 backdrop-blur-2xl transition-opacity duration-300",
          visible ? "opacity-100" : "opacity-0",
        )}
        aria-hidden
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          close();
        }}
        className={cn(
          "absolute top-4 end-4 z-20 flex h-11 w-11 items-center justify-center rounded-full",
          "border border-white/15 bg-white/10 text-white shadow-lg backdrop-blur-md",
          "transition-all duration-200 hover:scale-105 hover:bg-white/20 active:scale-95",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50",
        )}
        aria-label="إغلاق"
      >
        <X className="h-5 w-5" />
      </button>

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className={cn(
              "absolute start-3 top-1/2 z-20 -translate-y-1/2 sm:start-5",
              "flex h-11 w-11 items-center justify-center rounded-full sm:h-12 sm:w-12",
              "border border-white/15 bg-white/10 text-white shadow-lg backdrop-blur-md",
              "transition-all duration-200 hover:scale-105 hover:bg-white/20 active:scale-95",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50",
            )}
            aria-label="الصورة السابقة"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className={cn(
              "absolute end-3 top-1/2 z-20 -translate-y-1/2 sm:end-5",
              "flex h-11 w-11 items-center justify-center rounded-full sm:h-12 sm:w-12",
              "border border-white/15 bg-white/10 text-white shadow-lg backdrop-blur-md",
              "transition-all duration-200 hover:scale-105 hover:bg-white/20 active:scale-95",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50",
            )}
            aria-label="الصورة التالية"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        </>
      )}

      <div
        className="relative z-10 flex max-h-[85vh] w-full max-w-6xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <figure
          className={cn(
            "relative flex w-full items-center justify-center overflow-hidden rounded-2xl",
            "shadow-2xl ring-1 ring-white/10 transition-all duration-300 ease-out",
            visible ? "scale-100 opacity-100" : "scale-95 opacity-0",
            slideDir === "next" && "animate-lightbox-slide-next",
            slideDir === "prev" && "animate-lightbox-slide-prev",
          )}
        >
          <img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`صورة ${currentIndex + 1} من ${images.length}`}
            className="max-h-[78vh] w-auto max-w-full object-contain"
            draggable={false}
          />
        </figure>

        {hasMultiple && (
          <p className="mt-4 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-md">
            {currentIndex + 1} / {images.length}
          </p>
        )}
      </div>
    </div>,
    document.body,
  );
}
