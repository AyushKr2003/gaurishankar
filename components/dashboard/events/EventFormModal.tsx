"use client";

import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarPlus, Upload, X } from "lucide-react";

import { themeCssVariables } from "@/src/constants/theme";
import { eventsService } from "@/src/services/events/events.service";
import type { TempleEventInput, TempleEventRecord } from "@/src/types/events.types";
import { getApiErrorMessage } from "@/src/utils/apiError";

type EventFormModalProps = {
  isOpen: boolean;
  // The event being edited, or null to add a new one
  event: TempleEventRecord | null;
  onClose: () => void;
  onSaved: (event: TempleEventRecord) => void;
};

const emptyForm: TempleEventInput = {
  title: "",
  dateLabel: "",
  eventDate: "",
  description: "",
  link: "",
  tithi: "",
  sunrise: "",
  sunset: "",
  nakshatra: "",
  yoga: "",
  isPublished: true,
};

const toFormValues = (event: TempleEventRecord | null): TempleEventInput =>
  event
    ? {
        title: event.title ?? "",
        dateLabel: event.dateLabel ?? "",
        eventDate: event.eventDate ? event.eventDate.slice(0, 10) : "",
        description: event.description ?? "",
        link: event.link ?? "",
        tithi: event.tithi ?? "",
        sunrise: event.sunrise ?? "",
        sunset: event.sunset ?? "",
        nakshatra: event.nakshatra ?? "",
        yoga: event.yoga ?? "",
        isPublished: event.isPublished ?? true,
      }
    : emptyForm;

const inputClass =
  "mt-1.5 h-10 w-full rounded-lg border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-primary-text)] outline-none focus:border-[var(--color-accent-gold)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-accent-gold)_22%,transparent)]";

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-[var(--color-primary-text)]">
      {label}
      {hint ? <span className="ml-1 text-xs font-normal text-[var(--color-secondary-text)]">{hint}</span> : null}
      {children}
    </label>
  );
}

export function EventFormModal({ isOpen, event, onClose, onSaved }: EventFormModalProps) {
  // The parent gives this modal a new key each time it opens, so these start fresh from the event.
  const [form, setForm] = useState<TempleEventInput>(() => toFormValues(event));
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(event?.imageUrl || null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Free the local preview URL when it is replaced
  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith("blob:")) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const setField = <K extends keyof TempleEventInput>(key: K, value: TempleEventInput[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Please enter the event name.");
      return;
    }

    try {
      setError("");
      setIsSubmitting(true);
      const saved = event
        ? await eventsService.updateEvent(event._id, form, imageFile)
        : await eventsService.createEvent(form, imageFile);
      onSaved(saved);
      onClose();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[11000] grid place-items-center overflow-y-auto bg-[color-mix(in_srgb,var(--color-primary-text)_86%,transparent)] p-4 backdrop-blur-md"
          style={themeCssVariables}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative my-8 w-full max-w-[720px] rounded-lg border border-[color-mix(in_srgb,var(--color-accent-gold)_38%,var(--color-border))] bg-white p-6 text-left shadow-2xl sm:p-8"
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.98, y: 8 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-[var(--color-soft-cream)] text-[var(--color-temple-maroon)] transition hover:text-[var(--color-warm-saffron)] cursor-pointer"
              onClick={onClose}
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full border border-[color-mix(in_srgb,var(--color-accent-gold)_40%,transparent)] bg-[var(--color-soft-cream)] text-[var(--color-temple-maroon)]">
                <CalendarPlus size={22} />
              </span>
              <div>
                <h3 className="font-[var(--font-cormorant),serif] text-2xl font-semibold text-[var(--color-temple-name)]">
                  {event ? "Edit Event" : "Add Event"}
                </h3>
                <p className="text-xs text-[var(--color-secondary-text)]">
                  Shown in &quot;Upcoming Festivals &amp; Events&quot; on the home page.
                </p>
              </div>
            </div>

            {error ? (
              <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-600">
                {error}
              </p>
            ) : null}

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Event Name">
                  <input
                    className={inputClass}
                    value={form.title}
                    onChange={(e) => setField("title", e.target.value)}
                    placeholder="e.g. Mahashivratri"
                    required
                  />
                </Field>
                <Field label="Date" hint="(optional)">
                  <input
                    type="date"
                    className={inputClass}
                    value={form.eventDate}
                    onChange={(e) => setField("eventDate", e.target.value)}
                  />
                </Field>
                <Field label="Date Text on Card" hint="(e.g. During Shravan)">
                  <input
                    className={inputClass}
                    value={form.dateLabel}
                    onChange={(e) => setField("dateLabel", e.target.value)}
                    placeholder="Date to be announced"
                  />
                </Field>
                <Field label="Read More Link" hint="(optional)">
                  <input
                    className={inputClass}
                    value={form.link}
                    onChange={(e) => setField("link", e.target.value)}
                    placeholder="/events/mahashivratri"
                  />
                </Field>
              </div>

              <Field label="Description">
                <textarea
                  className={`${inputClass} h-24 resize-y py-2`}
                  value={form.description}
                  onChange={(e) => setField("description", e.target.value)}
                  placeholder="A short line about the event"
                />
              </Field>

              <div>
                <p className="text-sm font-semibold text-[var(--color-primary-text)]">Event Image</p>
                <div className="mt-1.5 flex items-center gap-4 rounded-lg border-2 border-dashed border-[var(--color-border)] bg-[var(--color-soft-cream)] p-4">
                  {previewUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={previewUrl} alt="Event preview" className="h-20 w-28 shrink-0 rounded object-cover" />
                  ) : null}
                  <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--color-temple-maroon)]">
                    <Upload size={18} className="text-[var(--color-warm-saffron)]" />
                    {previewUrl ? "Change image" : "Choose an image"}
                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                  </label>
                  <span className="ml-auto text-xs text-[var(--color-secondary-text)]">Max 5 MB</span>
                </div>
              </div>

              <fieldset className="rounded-lg border border-[var(--color-border)] p-4">
                <legend className="px-1 text-sm font-semibold text-[var(--color-temple-name)]">
                  Panchang <span className="text-xs font-normal text-[var(--color-secondary-text)]">(optional)</span>
                </legend>
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Tithi">
                    <input className={inputClass} value={form.tithi} onChange={(e) => setField("tithi", e.target.value)} placeholder="Chaturdashi" />
                  </Field>
                  <Field label="Sunrise">
                    <input className={inputClass} value={form.sunrise} onChange={(e) => setField("sunrise", e.target.value)} placeholder="6:12 AM" />
                  </Field>
                  <Field label="Sunset">
                    <input className={inputClass} value={form.sunset} onChange={(e) => setField("sunset", e.target.value)} placeholder="5:48 PM" />
                  </Field>
                  <Field label="Nakshatra">
                    <input className={inputClass} value={form.nakshatra} onChange={(e) => setField("nakshatra", e.target.value)} />
                  </Field>
                  <Field label="Yoga">
                    <input className={inputClass} value={form.yoga} onChange={(e) => setField("yoga", e.target.value)} />
                  </Field>
                </div>
              </fieldset>

              <label className="flex items-center gap-2 text-sm font-semibold text-[var(--color-primary-text)]">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) => setField("isPublished", e.target.checked)}
                  className="size-4 accent-[var(--color-temple-maroon)]"
                />
                Show on website
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold text-[var(--color-secondary-text)] hover:bg-[var(--color-soft-cream)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-temple-maroon)] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--color-warm-saffron)] disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? "Saving..." : event ? "Save Changes" : "Add Event"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
