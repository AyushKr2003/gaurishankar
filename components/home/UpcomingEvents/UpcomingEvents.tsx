"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

import { themeCssVariables } from "@/src/constants/theme";
import { eventsService } from "@/src/services/events/events.service";

import { EventsCarousel } from "./EventsCarousel";
import { StickyPanchang } from "./StickyPanchang";
import { UPCOMING_EVENTS_CONTENT } from "./upcoming-events.constants";
import { panchangSlides as defaultPanchangSlides, upcomingEvents as defaultEvents } from "./upcoming-events.data";
import { toPanchangSlide, toTempleEvent } from "./upcoming-events.mapper";
import type { PanchangSlide, TempleEvent } from "./upcoming-events.types";

export function UpcomingEvents() {
  // Start with the built-in festivals; replace them with the ones managed from the dashboard once loaded.
  const [events, setEvents] = useState<TempleEvent[]>(defaultEvents);
  const [slides, setSlides] = useState<PanchangSlide[]>(defaultPanchangSlides);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const eventCount = events.length;

  useEffect(() => {
    let isCancelled = false;

    eventsService
      .getPublishedEvents()
      .then((records) => {
        if (isCancelled || records.length === 0) return;
        setEvents(records.map(toTempleEvent));
        setSlides(records.map(toPanchangSlide));
        setCurrentIndex(0);
      })
      .catch((err) => {
        console.warn("Could not load events from the server, showing default festivals", err);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const moveToIndex = useCallback((index: number) => {
    setDirection(index >= currentIndex ? 1 : -1);
    setCurrentIndex(index);
  }, [currentIndex]);

  const moveByDirection = useCallback((nextDirection: 1 | -1) => {
    setDirection(nextDirection);
    setCurrentIndex((current) => {
      const nextIndex = current + nextDirection;

      if (nextIndex < 0) {
        return eventCount - 1;
      }

      if (nextIndex >= eventCount) {
        return 0;
      }

      return nextIndex;
    });
  }, [eventCount]);

  useEffect(() => {
    if (isPaused || eventCount < 2) {
      return;
    }

    const intervalId = window.setInterval(() => {
      moveByDirection(1);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isPaused, moveByDirection, eventCount]);

  return (
    <section
      className="bg-[var(--color-soft-cream)] py-20 sm:py-24 lg:py-[120px]"
      style={themeCssVariables}
      aria-labelledby="upcoming-events-title"
    >
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-6 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(320px,3fr)] lg:gap-10">
        <div>
          <motion.div
            className="mx-auto max-w-4xl text-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <h2
              id="upcoming-events-title"
              className="font-[var(--font-cormorant),serif] text-3xl font-semibold leading-tight text-[var(--color-temple-name)] sm:text-4xl"
            >
              {UPCOMING_EVENTS_CONTENT.title}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-[var(--color-secondary-text)] sm:text-lg">
              {UPCOMING_EVENTS_CONTENT.subtitle}
            </p>
          </motion.div>

          <EventsCarousel
            events={events}
            currentIndex={currentIndex}
            direction={direction}
            onChange={moveToIndex}
            onMove={moveByDirection}
            onPauseChange={setIsPaused}
          />
        </div>
        <StickyPanchang
          slides={slides}
          currentIndex={currentIndex}
          direction={direction}
          onChange={moveToIndex}
          onMove={moveByDirection}
        />
      </div>
    </section>
  );
}
