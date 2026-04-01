"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export type LightboxGalleryItem = {
  src: string;
  alt: string;
};

type LightboxImageProps = {
  src?: string;
  alt?: string;
  images?: LightboxGalleryItem[];
  index?: number;
  wrapperClassName?: string;
  imageClassName?: string;
  priority?: boolean;
};

export function LightboxImage({
  src,
  alt,
  images,
  index = 0,
  wrapperClassName,
  imageClassName,
  priority = false,
}: LightboxImageProps) {
  const gallery = useMemo<LightboxGalleryItem[]>(() => {
    if (images && images.length > 0) {
      return images;
    }

    if (src) {
      return [{ src, alt: alt ?? "Gallery image" }];
    }

    return [];
  }, [alt, images, src]);

  const safeStartIndex = gallery.length === 0 ? 0 : Math.min(Math.max(index, 0), gallery.length - 1);
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(safeStartIndex);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    setCurrentIndex(safeStartIndex);
  }, [safeStartIndex]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }

      if (event.key === "ArrowRight") {
        setCurrentIndex((value) => (value + 1) % gallery.length);
      }

      if (event.key === "ArrowLeft") {
        setCurrentIndex((value) => (value - 1 + gallery.length) % gallery.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [gallery.length, open]);

  if (gallery.length === 0) {
    return null;
  }

  const activeImage = gallery[currentIndex];
  const hasMultiple = gallery.length > 1;

  const goToPrevious = () => {
    setCurrentIndex((value) => (value - 1 + gallery.length) % gallery.length);
  };

  const goToNext = () => {
    setCurrentIndex((value) => (value + 1) % gallery.length);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setCurrentIndex(safeStartIndex);
          setOpen(true);
        }}
        className={cn("group relative block w-full text-left", wrapperClassName)}
        aria-label={`Open image: ${gallery[safeStartIndex]?.alt ?? "Gallery image"}`}
      >
        <Image
          src={gallery[safeStartIndex].src}
          alt={gallery[safeStartIndex].alt}
          fill
          priority={priority}
          className={cn("object-cover transition duration-700 group-hover:scale-105", imageClassName)}
        />
        <div className="pointer-events-none absolute right-4 bottom-4 rounded-full border border-white/40 bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
          View Large
        </div>
      </button>

      {open && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/92 p-3 sm:p-6" onClick={() => setOpen(false)}>
          <button
            type="button"
            aria-label="Close image viewer"
            className="absolute top-4 right-4 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition hover:bg-white/20"
            onClick={() => setOpen(false)}
          >
            Close
          </button>

          {hasMultiple && (
            <div className="absolute top-4 left-4 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm">
              {currentIndex + 1} / {gallery.length}
            </div>
          )}

          <div
            className="relative flex h-[84vh] w-full max-w-7xl items-center justify-center"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={(event) => setTouchStartX(event.changedTouches[0]?.clientX ?? null)}
            onTouchEnd={(event) => {
              if (!hasMultiple || touchStartX === null) return;

              const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX;
              const deltaX = touchStartX - touchEndX;

              if (Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                  goToNext();
                } else {
                  goToPrevious();
                }
              }

              setTouchStartX(null);
            }}
          >
            {hasMultiple && (
              <button
                type="button"
                aria-label="View previous image"
                className="absolute left-0 z-10 ml-1 rounded-full border border-white/20 bg-black/35 px-4 py-4 text-lg font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:ml-4"
                onClick={goToPrevious}
              >
                ‹
              </button>
            )}

            <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 shadow-[0_20px_90px_rgba(0,0,0,0.45)]">
              <Image src={activeImage.src} alt={activeImage.alt} fill className="object-contain" sizes="100vw" />
            </div>

            {hasMultiple && (
              <button
                type="button"
                aria-label="View next image"
                className="absolute right-0 z-10 mr-1 rounded-full border border-white/20 bg-black/35 px-4 py-4 text-lg font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:mr-4"
                onClick={goToNext}
              >
                ›
              </button>
            )}

            <div className="pointer-events-none absolute bottom-4 left-1/2 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 rounded-full border border-white/10 bg-black/40 px-4 py-3 text-center text-xs font-medium tracking-[0.08em] text-white/90 backdrop-blur-sm sm:text-sm">
              {activeImage.alt}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
