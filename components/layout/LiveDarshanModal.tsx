"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";

import { themeCssVariables } from "@/src/constants/theme";
import { LiveVideo } from "@/components/home/LiveDarshan";

type LiveDarshanModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function LiveDarshanModal({ isOpen, onClose }: LiveDarshanModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="pointer-events-auto fixed inset-0 z-[130] grid place-items-center overflow-y-auto bg-[color-mix(in_srgb,var(--color-primary-text)_88%,transparent)] p-3 backdrop-blur-md sm:p-6"
          style={themeCssVariables}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Live Darshan modal"
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-6xl"
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.98, y: 8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative overflow-hidden rounded-[28px] border border-[color-mix(in_srgb,var(--color-accent-gold)_42%,transparent)] bg-[var(--color-warm-ivory)] p-3 shadow-[0_28px_90px_color-mix(in_srgb,var(--color-primary-text)_24%,transparent)] sm:p-4">
              <button
                type="button"
                className="absolute right-5 top-5 z-20 grid size-10 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-warm-ivory)_92%,transparent)] text-[var(--color-temple-maroon)] shadow-lg backdrop-blur-md transition hover:text-[var(--color-warm-saffron)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)]"
                aria-label="Close Live Darshan"
                onClick={(event) => {
                  event.stopPropagation();
                  onClose();
                }}
              >
                <X aria-hidden="true" size={21} />
              </button>
              <LiveVideo activeIndex={0} fullViewEnabled={false} />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
