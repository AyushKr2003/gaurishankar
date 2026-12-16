"use client";

import { useCallback, useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { CalendarDays, Image as ImageIcon, Loader2, RefreshCw, Sparkles } from "lucide-react";

import { eventsService } from "@/src/services/events/events.service";
import { galleryService } from "@/src/services/gallery/gallery.service";
import { shringarService } from "@/src/services/shringar/shringar.service";
import type { TempleEventRecord } from "@/src/types/events.types";
import type { GalleryImage } from "@/src/types/gallery.types";
import type { ShringarItem } from "@/src/types/shringar.types";

type AdminOverviewProps = {
  onNavigate: (tab: string) => void;
};

type OverviewData = {
  events: TempleEventRecord[] | null;
  galleryImages: GalleryImage[] | null;
  galleryTotal: number | null;
  shringar: ShringarItem | null;
  shringarLoaded: boolean;
};

type Activity = {
  title: string;
  meta: string;
  status: string;
  time: number;
  tab: string;
};

const formatDate = (value?: string | null) =>
  value
    ? new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(value))
    : "";

const isLiveEvent = (event: TempleEventRecord) => {
  if (!event.isPublished) return false;
  if (!event.eventDate) return true;
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  return new Date(event.eventDate) >= today;
};

const quickActions: { label: string; tab: string; icon: LucideIcon }[] = [
  { label: "Manage Events", tab: "Events", icon: CalendarDays },
  { label: "Upload Gallery", tab: "Gallery", icon: ImageIcon },
  { label: "Update Shringar", tab: "Shringar", icon: Sparkles },
];

async function loadOverview(): Promise<OverviewData> {
  // Load each source on its own so one failing does not hide the others.
  const [events, gallery, shringar] = await Promise.allSettled([
    eventsService.getAllEvents(),
    galleryService.getGalleryData({ page: 1 }),
    shringarService.getShringar(),
  ]);

  return {
    events: events.status === "fulfilled" ? events.value : null,
    galleryImages: gallery.status === "fulfilled" ? gallery.value?.images ?? [] : null,
    galleryTotal:
      gallery.status === "fulfilled"
        ? gallery.value?.pagination?.totalItems ?? gallery.value?.images?.length ?? 0
        : null,
    shringar: shringar.status === "fulfilled" ? shringar.value : null,
    shringarLoaded: shringar.status === "fulfilled",
  };
}

export function AdminOverview({ onNavigate }: AdminOverviewProps) {
  const [data, setData] = useState<OverviewData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchOverview = useCallback(
    () =>
      loadOverview()
        .then(setData)
        .finally(() => setIsLoading(false)),
    [],
  );

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  const refresh = () => {
    setIsLoading(true);
    fetchOverview();
  };

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center bg-white p-16 text-center">
        <Loader2 className="size-8 animate-spin text-[var(--color-temple-maroon)]" />
        <p className="mt-3 text-sm font-semibold text-[var(--color-primary-text)]">Loading overview...</p>
      </div>
    );
  }

  const unavailable = "Not available";
  const liveEvents = data.events?.filter(isLiveEvent) ?? [];
  const shringarDate = data.shringar?.updatedAt || data.shringar?.createdAt;

  const metrics: { label: string; value: string; detail: string; icon: LucideIcon; tab: string }[] = [
    {
      label: "Events on Website",
      value: data.events ? String(liveEvents.length) : "—",
      detail: data.events ? `${data.events.length} total in dashboard` : unavailable,
      icon: CalendarDays,
      tab: "Events",
    },
    {
      label: "Gallery Photos",
      value: data.galleryTotal !== null ? String(data.galleryTotal) : "—",
      detail: data.galleryTotal !== null ? "Published in gallery" : unavailable,
      icon: ImageIcon,
      tab: "Gallery",
    },
    {
      label: "Today's Shringar",
      value: data.shringar ? "Uploaded" : data.shringarLoaded ? "Not set" : "—",
      detail: shringarDate ? `Updated ${formatDate(shringarDate)}` : data.shringarLoaded ? "No image yet" : unavailable,
      icon: Sparkles,
      tab: "Shringar",
    },
  ];

  const activities: Activity[] = [
    ...(data.events ?? []).map((event) => ({
      title: `Event: ${event.title}`,
      meta: event.dateLabel || formatDate(event.eventDate) || "No date set",
      status: isLiveEvent(event) ? "Live" : event.isPublished ? "Past" : "Hidden",
      time: new Date(event.updatedAt || event.createdAt || 0).getTime(),
      tab: "Events",
    })),
    ...(data.galleryImages ?? []).map((image) => ({
      title: "Gallery photo added",
      meta: image.title || formatDate(image.createdAt) || "Gallery",
      status: "Published",
      time: new Date(image.createdAt || 0).getTime(),
      tab: "Gallery",
    })),
    ...(data.shringar && shringarDate
      ? [{ title: "Shringar image updated", meta: formatDate(shringarDate), status: "Live", time: new Date(shringarDate).getTime(), tab: "Shringar" }]
      : []),
  ]
    .sort((a, b) => b.time - a.time)
    .slice(0, 6);

  return (
    <div className="bg-white px-5 py-6 sm:px-8 lg:py-8">
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={refresh}
          disabled={isLoading}
          className="inline-flex cursor-pointer items-center gap-2 border border-[var(--color-border)] bg-white px-4 py-2 text-xs font-semibold text-[var(--color-primary-text)] transition hover:bg-[var(--color-soft-cream)]"
        >
          <RefreshCw size={14} className={isLoading ? "animate-spin text-[var(--color-temple-maroon)]" : ""} />
          Refresh
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <button
            type="button"
            onClick={() => onNavigate(metric.tab)}
            className="cursor-pointer border border-[color-mix(in_srgb,var(--color-accent-gold)_38%,var(--color-border))] bg-[var(--color-white)] p-5 text-left shadow-[0_16px_42px_color-mix(in_srgb,var(--color-temple-maroon)_8%,transparent)] transition hover:border-[var(--color-accent-gold)]"
            key={metric.label}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[var(--color-secondary-text)]">{metric.label}</p>
                <p className="mt-3 text-3xl font-semibold text-[var(--color-temple-name)]">{metric.value}</p>
              </div>
              <span className="inline-flex h-11 w-11 items-center justify-center bg-[color-mix(in_srgb,var(--color-accent-gold)_18%,var(--color-soft-cream))] text-[var(--color-temple-maroon)]">
                <metric.icon aria-hidden="true" size={21} />
              </span>
            </div>
            <p className="mt-5 border-t border-[var(--color-border)] pt-4 text-sm text-[var(--color-secondary-text)]">
              {metric.detail}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
        <section className="border border-[var(--color-border)] bg-[var(--color-white)] p-5 shadow-[0_16px_42px_color-mix(in_srgb,var(--color-temple-maroon)_8%,transparent)] sm:p-6">
          <h3 className="font-[var(--font-cormorant),serif] text-2xl font-semibold text-[var(--color-temple-name)]">
            Recent Activity
          </h3>
          <p className="mt-1 text-sm text-[var(--color-secondary-text)]">
            Latest changes to events, gallery and shringar.
          </p>

          {activities.length === 0 ? (
            <p className="mt-6 border border-dashed border-[var(--color-border)] p-6 text-center text-sm text-[var(--color-secondary-text)]">
              Nothing yet. Updates you make will show here.
            </p>
          ) : (
            <div className="mt-6 overflow-hidden border border-[var(--color-border)]">
              {activities.map((activity, index) => (
                <button
                  type="button"
                  onClick={() => onNavigate(activity.tab)}
                  className="grid w-full cursor-pointer gap-3 border-b border-[var(--color-border)] px-4 py-4 text-left transition last:border-b-0 hover:bg-[var(--color-warm-ivory)] sm:grid-cols-[1fr_auto] sm:items-center"
                  key={`${activity.title}-${index}`}
                >
                  <div>
                    <p className="font-semibold text-[var(--color-primary-text)]">{activity.title}</p>
                    <p className="mt-1 text-sm text-[var(--color-secondary-text)]">{activity.meta}</p>
                  </div>
                  <span
                    className={`w-fit px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] ${
                      activity.status === "Live" || activity.status === "Published"
                        ? "bg-[color-mix(in_srgb,var(--color-bilva-green)_12%,var(--color-white))] text-[var(--color-bilva-green)]"
                        : "bg-[var(--color-soft-cream)] text-[var(--color-secondary-text)]"
                    }`}
                  >
                    {activity.status}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="h-fit border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-soft-cream)_82%,var(--color-white))] p-5 shadow-[0_16px_42px_color-mix(in_srgb,var(--color-temple-maroon)_8%,transparent)] sm:p-6">
          <h3 className="font-[var(--font-cormorant),serif] text-2xl font-semibold text-[var(--color-temple-name)]">
            Quick Actions
          </h3>
          <div className="mt-5 grid gap-3">
            {quickActions.map((action) => (
              <button
                className="flex items-center gap-3 border border-[var(--color-border)] bg-[var(--color-white)] p-4 text-left text-sm font-bold text-[var(--color-temple-name)] transition hover:border-[var(--color-accent-gold)] hover:text-[var(--color-temple-maroon)] cursor-pointer"
                key={action.label}
                type="button"
                onClick={() => onNavigate(action.tab)}
              >
                <action.icon aria-hidden="true" className="text-[var(--color-warm-saffron)]" size={20} />
                {action.label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
