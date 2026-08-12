"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import type { GalleryImage } from "./gallery.types";

type GalleryMosaicProps = {
  images: GalleryImage[];
};

export function GalleryMosaic({ images }: GalleryMosaicProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const showPreviousImage = useCallback(() => {
    setLightboxIndex((currentIndex) => {
      if (currentIndex === null) {
        return currentIndex;
      }

      return currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    });
  }, [images.length]);

  const showNextImage = useCallback(() => {
    setLightboxIndex((currentIndex) => {
      if (currentIndex === null) {
        return currentIndex;
      }

      return currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    });
  }, [images.length]);

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      }

      if (event.key === "ArrowLeft") {
        showPreviousImage();
      }

      if (event.key === "ArrowRight") {
        showNextImage();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, showNextImage, showPreviousImage]);

  const selectedImage =
    lightboxIndex === null ? null : images[lightboxIndex] ?? null;

  return (
    <>
      <div className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-5 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-4">
        {images.map((item, index) => (
          <motion.figure
            key={item.id}
            className={`group relative overflow-hidden border border-[var(--color-border)] bg-[var(--color-soft-cream)] shadow-[0_18px_55px_color-mix(in_srgb,var(--color-temple-maroon)_10%,transparent)] ${
              item.featured
                ? "sm:col-span-2 lg:row-span-2"
                : index === 2
                  ? "lg:col-span-2"
                  : ""
            }`}
            style={{
              borderRadius: item.featured ? "30px" : "24px",
            }}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: index * 0.05, ease: "easeOut" }}
          >
            <button
              type="button"
              className="relative block size-full cursor-zoom-in overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent-gold)]"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Open gallery image ${index + 1}`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                unoptimized
                sizes={
                  item.featured
                    ? "(min-width: 1024px) 50vw, 100vw"
                    : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                }
                className="object-cover transition duration-700 ease-out group-hover:scale-105"
              />
            </button>
          </motion.figure>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage ? (
          <motion.div
            className="fixed inset-0 z-[12000] grid place-items-center bg-[color-mix(in_srgb,var(--color-primary-text)_90%,transparent)] p-4 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image preview"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full bg-[var(--color-warm-ivory)] text-[var(--color-temple-maroon)] shadow-lg transition hover:text-[var(--color-warm-saffron)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)]"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex(null);
              }}
              aria-label="Close gallery image"
            >
              <X aria-hidden="true" size={22} />
            </button>

            {images.length > 1 ? (
              <>
                <button
                  type="button"
                  className="absolute left-3 top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-warm-ivory)_92%,transparent)] text-[var(--color-temple-maroon)] shadow-lg backdrop-blur-md transition hover:text-[var(--color-warm-saffron)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)] sm:left-5"
                  onClick={(event) => {
                    event.stopPropagation();
                    showPreviousImage();
                  }}
                  aria-label="Show previous gallery image"
                >
                  <ChevronLeft aria-hidden="true" size={24} />
                </button>
                <button
                  type="button"
                  className="absolute right-3 top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-warm-ivory)_92%,transparent)] text-[var(--color-temple-maroon)] shadow-lg backdrop-blur-md transition hover:text-[var(--color-warm-saffron)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)] sm:right-5"
                  onClick={(event) => {
                    event.stopPropagation();
                    showNextImage();
                  }}
                  aria-label="Show next gallery image"
                >
                  <ChevronRight aria-hidden="true" size={24} />
                </button>
              </>
            ) : null}

            <motion.div
              className="relative h-full max-h-[92vh] w-full max-w-[94vw]"
              initial={{ scale: 0.96, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, y: 8 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={selectedImage.image}
                alt={selectedImage.alt}
                fill
                unoptimized
                sizes="94vw"
                className="object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

