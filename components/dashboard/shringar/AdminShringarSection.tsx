"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Eye,
  Image as ImageIcon,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
} from "lucide-react";

import { shringarService } from "@/src/services/shringar/shringar.service";
import type { ShringarItem } from "@/src/types/shringar.types";
import { resolveImageUrl } from "@/src/utils/imageUrl";

import { initialMockShringarItems, shringarMetrics } from "./shringar.data";
import { UploadShringarModal } from "./UploadShringarModal";

export function AdminShringarSection() {
  const [shringar, setShringar] = useState<ShringarItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedPreviewImage, setSelectedPreviewImage] = useState<string | null>(null);

  const fetchLiveShringar = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await shringarService.getShringar();
      if (data) {
        setShringar(data);
      }
    } catch (err) {
      console.warn("Using default Shringar view", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveShringar();
  }, [fetchLiveShringar]);

  const activeImageUrl = shringar?.url_path || initialMockShringarItems[0]?.imageUrl;
  const activeTitle = "Daily Mahadev Divya Shringar";
  const activeDate = shringar?.updatedAt
    ? new Date(shringar.updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) +
      " · " +
      new Date(shringar.updatedAt).toLocaleDateString()
    : "Today 5:00 AM";

  return (
    <div className="bg-white min-h-[calc(100vh-80px)] p-6 space-y-6">
      {/* Action & Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--color-border)] pb-5">
        <div>
          <h3 className="font-[var(--font-cormorant),serif] text-2xl font-semibold text-[var(--color-temple-name)]">
            Shringar Management
          </h3>
          <p className="text-xs text-[var(--color-secondary-text)]">
            Upload and update daily deity Shringar (overwrites existing active record).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={fetchLiveShringar}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-primary-text)] transition hover:bg-[var(--color-soft-cream)]"
          >
            <RefreshCw className={isLoading ? "animate-spin" : ""} size={14} />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--color-temple-maroon)] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[var(--color-warm-saffron)]"
          >
            <Plus size={16} />
            Upload / Update Shringar
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-4 md:grid-cols-3">
        {shringarMetrics.map((metric) => (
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
                {metric.label.includes("Latest") ? activeDate : metric.value}
              </p>
              <p className="text-[11px] text-[var(--color-secondary-text)]">
                {metric.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Active Singleton Shringar Card Display */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-[var(--color-border)] bg-white p-16 text-center">
          <Loader2 className="size-8 animate-spin text-[var(--color-temple-maroon)]" />
          <p className="mt-3 text-sm font-semibold text-[var(--color-primary-text)]">
            Loading Shringar details...
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-[color-mix(in_srgb,var(--color-accent-gold)_38%,var(--color-border))] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-[var(--color-soft-cream)] text-[var(--color-temple-maroon)]">
                <Sparkles size={20} />
              </span>
              <div>
                <h4 className="font-[var(--font-cormorant),serif] text-xl font-semibold text-[var(--color-temple-name)]">
                  Active Deity Shringar
                </h4>
                <p className="text-xs text-[var(--color-secondary-text)]">
                  Currently live on temple website and Aarti & Puja portal.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Darshan
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-[380px_1fr] items-center">
            {/* Shringar Image Display */}
            <div className="group relative h-80 w-full overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-soft-cream)] shadow-md">
              <img
                src={resolveImageUrl(activeImageUrl)}
                alt={activeTitle}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <button
                type="button"
                onClick={() => setSelectedPreviewImage(resolveImageUrl(activeImageUrl))}
                className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-200 group-hover:opacity-100 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[var(--color-temple-maroon)] shadow">
                  <Eye size={16} /> Preview Full Screen
                </span>
              </button>
            </div>

            {/* Info Panel */}
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-warm-saffron)]">
                  Today&apos;s Darshan
                </p>
                <h3 className="mt-1 font-[var(--font-cormorant),serif] text-3xl font-semibold text-[var(--color-temple-name)]">
                  {activeTitle}
                </h3>
              </div>

              <div className="grid gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-soft-cream)] p-4 text-xs text-[var(--color-primary-text)]">
                <div className="flex justify-between border-b border-[var(--color-border)] pb-2">
                  <span className="text-[var(--color-secondary-text)]">Storage Folder</span>
                  <span className="font-mono font-semibold text-[var(--color-temple-maroon)]">
                    {shringar?.folder || "shringar"}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[var(--color-border)] pb-2">
                  <span className="text-[var(--color-secondary-text)]">Cloudinary Public ID</span>
                  <span className="font-mono font-semibold text-[var(--color-temple-maroon)]">
                    {shringar?.publicId || "shringar/active"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-secondary-text)]">Last Updated</span>
                  <span className="font-semibold">{activeDate}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-temple-maroon)] px-6 py-3 text-xs font-bold text-white transition hover:bg-[var(--color-warm-saffron)] cursor-pointer"
                >
                  <Plus size={16} />
                  Update Shringar Photo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      <UploadShringarModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={(newRecord) => {
          if (newRecord) {
            setShringar(newRecord);
          }
          fetchLiveShringar();
        }}
      />

      {/* Preview Modal */}
      {selectedPreviewImage ? (
        <div
          className="fixed inset-0 z-[12000] grid place-items-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPreviewImage(null)}
        >
          <div
            className="relative max-w-4xl overflow-hidden rounded-lg bg-white p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedPreviewImage}
              alt="Shringar Full View"
              className="max-h-[82vh] w-full object-contain rounded"
            />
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
