"use client";

import { useCallback, useEffect, useState } from "react";
import { CalendarDays, Eye, EyeOff, Loader2, Pencil, Plus, RefreshCw, Trash2 } from "lucide-react";

import { eventsService } from "@/src/services/events/events.service";
import type { TempleEventRecord } from "@/src/types/events.types";
import { getApiErrorMessage } from "@/src/utils/apiError";

import { EventFormModal } from "./EventFormModal";

const formatDate = (value: string | null) =>
  value
    ? new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", day: "2-digit", month: "short", year: "numeric" }).format(new Date(value))
    : null;

const isPast = (value: string | null) => {
  if (!value) return false;
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  return new Date(value) < today;
};

export function AdminEventsSection() {
  const [events, setEvents] = useState<TempleEventRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<TempleEventRecord | null>(null);

  const [formKey, setFormKey] = useState(0);

  const fetchEvents = useCallback(
    () =>
      eventsService
        .getAllEvents()
        .then((records) => {
          setEvents(records);
          setError("");
        })
        .catch((err) => setError(getApiErrorMessage(err)))
        .finally(() => setIsLoading(false)),
    [],
  );

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const loadEvents = () => {
    setIsLoading(true);
    fetchEvents();
  };

  const openForm = (event: TempleEventRecord | null) => {
    setEditingEvent(event);
    setFormKey((key) => key + 1);
    setIsFormOpen(true);
  };

  const handleSaved = () => {
    // Reload so the list keeps the server's ordering
    loadEvents();
  };

  const togglePublished = async (event: TempleEventRecord) => {
    try {
      setBusyId(event._id);
      setError("");
      const updated = await eventsService.updateEvent(event._id, { isPublished: !event.isPublished });
      setEvents((prev) => prev.map((item) => (item._id === event._id ? updated : item)));
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (event: TempleEventRecord) => {
    if (!confirm(`Delete "${event.title}"? This cannot be undone.`)) return;

    try {
      setBusyId(event._id);
      setError("");
      await eventsService.deleteEvent(event._id);
      setEvents((prev) => prev.filter((item) => item._id !== event._id));
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const liveCount = events.filter((event) => event.isPublished && !isPast(event.eventDate)).length;

  return (
    <div className="min-h-[calc(100vh-80px)] space-y-6 bg-white p-6">
      <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-[var(--font-cormorant),serif] text-2xl font-semibold text-[var(--color-temple-name)]">
            Festivals &amp; Events
          </h3>
          <p className="text-xs text-[var(--color-secondary-text)]">
            {liveCount} showing on the home page. Past events and hidden events are not shown.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={loadEvents}
            disabled={isLoading}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-primary-text)] transition hover:bg-[var(--color-soft-cream)]"
          >
            <RefreshCw size={14} className={isLoading ? "animate-spin text-[var(--color-temple-maroon)]" : ""} />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => openForm(null)}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--color-temple-maroon)] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[var(--color-warm-saffron)]"
          >
            <Plus size={16} />
            Add Event
          </button>
        </div>
      </div>

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-600">{error}</p>
      ) : null}

      {isLoading ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-[var(--color-border)] p-16 text-center">
          <Loader2 className="size-8 animate-spin text-[var(--color-temple-maroon)]" />
          <p className="mt-3 text-sm font-semibold text-[var(--color-primary-text)]">Loading events...</p>
        </div>
      ) : events.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--color-border)] p-12 text-center">
          <CalendarDays className="size-12 text-[var(--color-secondary-text)] opacity-40" />
          <p className="mt-3 text-base font-semibold text-[var(--color-primary-text)]">No events yet</p>
          <p className="mt-1 max-w-md text-xs text-[var(--color-secondary-text)]">
            Until you add one, the home page shows the default festival list. Click &quot;Add Event&quot; to start.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-[var(--color-border)]">
          {events.map((event) => {
            const past = isPast(event.eventDate);
            const status = !event.isPublished ? "Hidden" : past ? "Past" : "Live";

            return (
              <div
                key={event._id}
                className="grid gap-4 border-b border-[var(--color-border)] p-4 last:border-b-0 sm:grid-cols-[112px_1fr_auto] sm:items-center"
              >
                <div className="h-20 w-28 overflow-hidden rounded bg-[var(--color-soft-cream)]">
                  {event.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={event.imageUrl} alt={event.title} className="h-full w-full object-cover" />
                  ) : (
                    <div className="grid h-full place-items-center text-[var(--color-secondary-text)]">
                      <CalendarDays size={22} className="opacity-50" />
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-[var(--color-primary-text)]">{event.title}</p>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] ${
                        status === "Live"
                          ? "bg-[color-mix(in_srgb,var(--color-bilva-green)_12%,var(--color-white))] text-[var(--color-bilva-green)]"
                          : "bg-[var(--color-soft-cream)] text-[var(--color-secondary-text)]"
                      }`}
                    >
                      {status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[var(--color-warm-saffron)]">
                    {[formatDate(event.eventDate), event.dateLabel].filter(Boolean).join(" · ") || "No date set"}
                  </p>
                  {event.description ? (
                    <p className="mt-1 line-clamp-2 text-sm text-[var(--color-secondary-text)]">{event.description}</p>
                  ) : null}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    title={event.isPublished ? "Hide from website" : "Show on website"}
                    disabled={busyId === event._id}
                    onClick={() => togglePublished(event)}
                    className="grid size-9 place-items-center rounded-full border border-[var(--color-border)] text-[var(--color-temple-maroon)] transition hover:border-[var(--color-accent-gold)] disabled:opacity-50 cursor-pointer"
                  >
                    {event.isPublished ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                  <button
                    type="button"
                    title="Edit"
                    disabled={busyId === event._id}
                    onClick={() => openForm(event)}
                    className="grid size-9 place-items-center rounded-full border border-[var(--color-border)] text-[var(--color-temple-maroon)] transition hover:border-[var(--color-accent-gold)] disabled:opacity-50 cursor-pointer"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    type="button"
                    title="Delete"
                    disabled={busyId === event._id}
                    onClick={() => handleDelete(event)}
                    className="grid size-9 place-items-center rounded-full border border-[var(--color-border)] text-red-600 transition hover:bg-red-600 hover:text-white disabled:opacity-50 cursor-pointer"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <EventFormModal
        key={formKey}
        isOpen={isFormOpen}
        event={editingEvent}
        onClose={() => setIsFormOpen(false)}
        onSaved={handleSaved}
      />
    </div>
  );
}
