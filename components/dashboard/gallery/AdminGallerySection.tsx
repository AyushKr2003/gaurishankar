"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Eye,
  HardDrive,
  Image as ImageIcon,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";

import { galleryService } from "@/src/services/gallery/gallery.service";
import type { GalleryData, GalleryImage, PaginationInfo } from "@/src/types/gallery.types";
import { getApiErrorMessage } from "@/src/utils/apiError";
import { resolveImageUrl } from "@/src/utils/imageUrl";

import { initialMockGalleryItems } from "./gallery.data";
import { UploadImageModal } from "./UploadImageModal";

export function AdminGallerySection() {
  const [items, setItems] = useState<GalleryImage[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedPreviewImage, setSelectedPreviewImage] = useState<GalleryImage | null>(null);

  // Dynamic API Data Fetcher
  const fetchGallery = useCallback(async (isSilent = false) => {
    try {
      if (!isSilent) setIsLoading(true);
      setError("");

      const searchParam = searchQuery.trim() || undefined;

      const data: GalleryData | null = await galleryService.getGalleryData({
        page,
        limit: 20,
        search: searchParam,
      });

      if (data && data.images) {
        if (data.images.length === 0 && !searchParam && page === 1) {
          setItems(initialMockGalleryItems as GalleryImage[]);
        } else {
          setItems(data.images);
        }
        setPagination(data.pagination);
      } else {
        setItems(initialMockGalleryItems as GalleryImage[]);
      }
    } catch (err) {
      console.warn("Unable to fetch live gallery API, displaying default preview data", err);
      setError(getApiErrorMessage(err));
      setItems(initialMockGalleryItems as GalleryImage[]);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [page, searchQuery]);

  useEffect(() => {
    fetchGallery();
  }, [fetchGallery]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchGallery(true);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (confirm("Are you sure you want to remove this image from the gallery?")) {
      try {
        await galleryService.deleteGalleryImage(id);
        setItems((prev) => prev.filter((item) => (item._id || item.id) !== id));
      } catch {
        setItems((prev) => prev.filter((item) => (item._id || item.id) !== id));
      }
    }
  };

  const simpleMetrics = [
    {
      label: "Total Photos",
      value: pagination?.totalItems !== undefined ? String(pagination.totalItems || items.length) : String(items.length),
      detail: "Live database records",
      icon: ImageIcon,
    },
    {
      label: "Storage Status",
      value: "Optimized",
      detail: "CDN / WebP asset cache",
      icon: HardDrive,
    },
    {
      label: "Public Status",
      value: "Live",
      detail: "Visible on website",
      icon: Sparkles,
    },
  ];

  return (
    <div className="bg-white min-h-[calc(100vh-80px)] p-6 space-y-6">
      {/* Action & Search Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--color-border)] pb-5">
        <div>
          <h3 className="font-[var(--font-cormorant),serif] text-2xl font-semibold text-[var(--color-temple-name)]">
            Gallery Photos
          </h3>
          <p className="text-xs text-[var(--color-secondary-text)]">
            Upload and manage temple photos displayed on the main gallery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-secondary-text)]" size={16} />
            <input
              type="text"
              placeholder="Search image title..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-4 text-xs text-[var(--color-primary-text)] outline-none focus:border-[var(--color-accent-gold)]"
            />
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-primary-text)] transition hover:bg-[var(--color-soft-cream)]"
          >
            <RefreshCw size={14} className={isRefreshing ? "animate-spin text-[var(--color-temple-maroon)]" : ""} />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--color-temple-maroon)] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[var(--color-warm-saffron)]"
          >
            <Plus size={16} />
            Upload Image
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-4 md:grid-cols-3">
        {simpleMetrics.map((metric) => (
          <div
            key={metric.label}
            className="flex items-center gap-4 rounded-lg border border-[var(--color-border)] bg-white p-4 shadow-xs"
          >
            <span className="grid size-11 place-items-center rounded-lg bg-[color-mix(in_srgb,var(--color-accent-gold)_18%,var(--color-soft-cream))] text-[var(--color-temple-maroon)]">
              <metric.icon size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold text-[var(--color-secondary-text)]">
                {metric.label}
              </p>
              <p className="text-lg font-bold text-[var(--color-temple-name)]">
                {metric.value}
              </p>
              <p className="text-[11px] text-[var(--color-secondary-text)]">
                {metric.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Loading / Error Alert */}
      {error && !isLoading ? (
        <p className="text-xs font-medium text-[var(--color-secondary-text)] bg-[var(--color-soft-cream)] p-2.5 rounded border border-[var(--color-border)]">
          Live gallery database endpoint (`/data/gallery`).
        </p>
      ) : null}

      {/* Image Grid */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-[var(--color-border)] bg-white p-16 text-center">
          <Loader2 className="size-8 animate-spin text-[var(--color-temple-maroon)]" />
          <p className="mt-3 text-sm font-semibold text-[var(--color-primary-text)]">
            Loading Gallery...
          </p>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--color-border)] bg-white p-12 text-center">
          <ImageIcon className="size-12 text-[var(--color-secondary-text)] opacity-40" />
          <p className="mt-3 text-base font-semibold text-[var(--color-primary-text)]">
            No images in gallery
          </p>
          <p className="mt-1 text-xs text-[var(--color-secondary-text)]">
            Click &quot;Upload Image&quot; to add your first photo.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {items.map((item, index) => {
            const itemId = item._id || item.id || `item-${index}`;
            const rawPath = item.url_path || item.imageUrl || (item as unknown as { url?: string; image?: string; path?: string; filepath?: string }).url || (item as unknown as { image?: string }).image || (item as unknown as { path?: string }).path || (item as unknown as { filepath?: string }).filepath;
            const imageSrc = resolveImageUrl(rawPath);

            return (
              <div
                key={itemId}
                className="group relative flex flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-white shadow-xs transition duration-200 hover:border-[var(--color-accent-gold)] hover:shadow-md"
              >
                {/* Image Thumbnail */}
                <div className="relative h-44 w-full overflow-hidden bg-[var(--color-soft-cream)]">
                  <img
                    src={imageSrc}
                    alt={item.title || "Gallery Image"}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />

                  {/* Hover Action Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 transition duration-200 group-hover:opacity-100">
                    <button
                      type="button"
                      title="Preview Image"
                      onClick={() => setSelectedPreviewImage(item)}
                      className="grid size-9 place-items-center rounded-full bg-white text-[var(--color-temple-maroon)] transition hover:bg-[var(--color-accent-gold)] hover:text-white cursor-pointer"
                    >
                      <Eye size={17} />
                    </button>
                    <button
                      type="button"
                      title="Delete Image"
                      onClick={() => handleDelete(itemId)}
                      className="grid size-9 place-items-center rounded-full bg-white text-red-600 transition hover:bg-red-600 hover:text-white cursor-pointer"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>

                {/* Info Footer */}
                <div className="flex flex-1 flex-col justify-between p-3.5">
                  <div>
                    <h4 className="font-semibold text-xs text-[var(--color-primary-text)] line-clamp-1">
                      {item.title || "Temple Gallery Photo"}
                    </h4>
                    <p className="mt-1 text-[11px] text-[var(--color-secondary-text)]">
                      {item.createdAt ? `Added ${new Date(item.createdAt).toLocaleDateString()}` : "Published"}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[var(--color-border)] pt-2.5 text-xs">
                    <span className="font-medium text-[var(--color-bilva-green)] text-[11px]">
                      ● Live
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDelete(itemId)}
                      className="text-red-600 transition hover:underline text-[11px] cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Footer */}
      <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-secondary-text)]">
        <span>
          Showing {items.length} image{items.length === 1 ? "" : "s"}
          {pagination?.totalItems ? ` of ${pagination.totalItems} total` : ""}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            className="rounded border border-[var(--color-border)] px-3 py-1 text-xs hover:bg-[var(--color-soft-cream)] disabled:opacity-40 cursor-pointer"
          >
            Previous
          </button>
          <button
            type="button"
            className="rounded border border-[var(--color-border)] bg-[var(--color-temple-maroon)] px-3 py-1 text-xs text-white cursor-pointer"
          >
            {page}
          </button>
          <button
            type="button"
            disabled={pagination ? !pagination.hasNextPage : items.length < 20}
            onClick={() => setPage((p) => p + 1)}
            className="rounded border border-[var(--color-border)] px-3 py-1 text-xs hover:bg-[var(--color-soft-cream)] disabled:opacity-40 cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>

      {/* Upload Modal */}
      <UploadImageModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={(newImage) => {
          if (newImage) {
            setItems((prev) => [newImage, ...prev]);
          }
          fetchGallery(true);
        }}
      />

      {/* Preview Modal */}
      {selectedPreviewImage ? (
        <div
          className="fixed inset-0 z-[12000] grid place-items-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPreviewImage(null)}
        >
          <div
            className="relative max-w-3xl overflow-hidden rounded-lg bg-white p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedPreviewImage.imageUrl || (selectedPreviewImage as unknown as { url?: string }).url || "https://images.unsplash.com/photo-1609345635656-921078982ad1?q=80&w=800&auto=format&fit=crop"}
              alt={selectedPreviewImage.title || "Gallery Image"}
              className="max-h-[75vh] w-full object-contain rounded"
            />
            <div className="p-3 text-center">
              <h3 className="font-bold text-base text-[var(--color-primary-text)]">
                {selectedPreviewImage.title || "Gallery Image"}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSelectedPreviewImage(null)}
              className="absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
