import type { TempleEventRecord } from "@/src/types/events.types";

import type { PanchangSlide, TempleEvent } from "./upcoming-events.types";

const FALLBACK_IMAGE = "/images/homepage/mandir-view.png";

// eventDate is stored as midnight UTC of the chosen day; read it back in UTC so the day never shifts.
const formatDatePart = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", ...options }).format(date);

export function toTempleEvent(record: TempleEventRecord): TempleEvent {
  return {
    title: record.title,
    date: record.dateLabel || "Date to be announced",
    description: record.description,
    imageSrc: record.imageUrl || FALLBACK_IMAGE,
    href: record.link || "",
  };
}

export function toPanchangSlide(record: TempleEventRecord): PanchangSlide {
  const date = record.eventDate ? new Date(record.eventDate) : null;
  const hasDate = date !== null && !Number.isNaN(date.getTime());

  return {
    label: `${record.title} Panchang ${record._id}`,
    festivalName: record.title,
    festivalDate: record.dateLabel || "Date to be announced",
    month: hasDate ? formatDatePart(date, { month: "long", year: "numeric" }) : "Panchang",
    weekday: hasDate ? formatDatePart(date, { weekday: "long" }) : "TBD",
    dateNumber: hasDate ? formatDatePart(date, { day: "2-digit" }) : "--",
    tithi: record.tithi || "As per Panchang",
    sunrise: record.sunrise || "Local timing",
    sunset: record.sunset || "Local timing",
    nakshatra: record.nakshatra || "To be announced",
    yoga: record.yoga || "To be announced",
    festival: record.title,
  };
}
