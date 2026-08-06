"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { themeCssVariables } from "@/src/constants/theme";

import { GALLERY_CONTENT } from "./gallery.constants";
import { galleryImages } from "./gallery.data";
import { GalleryMosaic } from "./GalleryMosaic";

type GalleryProps = {
  showAll?: boolean;
  currentPage?: number;
};

const HOME_GALLERY_LIMIT = 8;
const GALLERY_PAGE_SIZE = 9;
const PAGINATION_WINDOW = 1;

function getLatestImages() {
  return [...galleryImages].sort(
    (firstImage, secondImage) =>
      new Date(secondImage.uploadedAt).getTime() -
      new Date(firstImage.uploadedAt).getTime(),
  );
}

function getPaginationItems(activePage: number, totalPages: number) {
  const pages = new Set([1, totalPages]);

  for (
    let pageNumber = activePage - PAGINATION_WINDOW;
    pageNumber <= activePage + PAGINATION_WINDOW;
    pageNumber += 1
  ) {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      pages.add(pageNumber);
    }
  }

  return [...pages].sort((firstPage, secondPage) => firstPage - secondPage);
}

export function Gallery({ showAll = false, currentPage = 1 }: GalleryProps) {
  const latestImages = getLatestImages();
  const totalPages = Math.max(1, Math.ceil(latestImages.length / GALLERY_PAGE_SIZE));
  const activePage = Math.min(Math.max(currentPage, 1), totalPages);
  const startIndex = (activePage - 1) * GALLERY_PAGE_SIZE;
  const visibleImages = showAll
    ? latestImages.slice(startIndex, startIndex + GALLERY_PAGE_SIZE)
    : latestImages.slice(0, HOME_GALLERY_LIMIT);
  const hasPagination = showAll && totalPages > 1;
  const paginationItems = getPaginationItems(activePage, totalPages);

  return (
    <section
      className="relative overflow-hidden bg-[var(--color-soft-cream)] py-16 sm:py-20 lg:py-24"
      style={themeCssVariables}
      aria-labelledby="gallery-title"
    >
      <div
        className="absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-[color-mix(in_srgb,var(--color-accent-gold)_14%,transparent)] blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1440px] px-6 sm:px-8">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-warm-saffron)]">
            {GALLERY_CONTENT.label}
          </p>
          <h2
            id="gallery-title"
            className="mt-4 font-[var(--font-cormorant),serif] text-3xl font-semibold leading-tight text-[var(--color-temple-name)] sm:text-4xl lg:text-5xl"
          >
            {GALLERY_CONTENT.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[var(--color-secondary-text)] sm:text-lg">
            {GALLERY_CONTENT.subtitle}
          </p>
        </motion.div>

        <GalleryMosaic images={visibleImages} />

        {hasPagination ? (
          <nav
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
            aria-label="Gallery pagination"
          >
            <Link
              href={`/gallery?page=${Math.max(activePage - 1, 1)}`}
              aria-disabled={activePage === 1}
              className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-bold uppercase tracking-[0.12em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)] ${
                activePage === 1
                  ? "pointer-events-none border-[var(--color-border)] text-[var(--color-secondary-text)] opacity-60"
                  : "border-[var(--color-temple-maroon)] text-[var(--color-temple-maroon)] hover:bg-[var(--color-temple-maroon)] hover:text-[var(--color-white)]"
              }`}
            >
              Prev
            </Link>

            {paginationItems.map((pageNumber, index) => {
              const isActive = pageNumber === activePage;
              const previousPage = paginationItems[index - 1];
              const hasGap = previousPage ? pageNumber - previousPage > 1 : false;

              return (
                <span key={pageNumber} className="inline-flex items-center gap-3">
                  {hasGap ? (
                    <span className="text-sm font-bold text-[var(--color-secondary-text)]">
                      ...
                    </span>
                  ) : null}
                  <Link
                    href={`/gallery?page=${pageNumber}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)] ${
                      isActive
                        ? "border-[var(--color-temple-maroon)] bg-[var(--color-temple-maroon)] text-[var(--color-white)]"
                        : "border-[var(--color-border)] text-[var(--color-temple-name)] hover:border-[var(--color-temple-maroon)] hover:text-[var(--color-temple-maroon)]"
                    }`}
                  >
                    {pageNumber}
                  </Link>
                </span>
              );
            })}

            <Link
              href={`/gallery?page=${Math.min(activePage + 1, totalPages)}`}
              aria-disabled={activePage === totalPages}
              className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-bold uppercase tracking-[0.12em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)] ${
                activePage === totalPages
                  ? "pointer-events-none border-[var(--color-border)] text-[var(--color-secondary-text)] opacity-60"
                  : "border-[var(--color-temple-maroon)] text-[var(--color-temple-maroon)] hover:bg-[var(--color-temple-maroon)] hover:text-[var(--color-white)]"
              }`}
            >
              Next
            </Link>
          </nav>
        ) : null}

        {!showAll ? (
          <div className="mt-10 flex justify-center">
            <Link
              href="/gallery"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--color-temple-maroon)] px-7 text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-white)] shadow-[0_16px_38px_color-mix(in_srgb,var(--color-temple-maroon)_18%,transparent)] transition hover:bg-[var(--color-donate-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)]"
            >
              View More
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
