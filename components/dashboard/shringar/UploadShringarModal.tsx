"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ImagePlus, Upload, X } from "lucide-react";

import { themeCssVariables } from "@/src/constants/theme";
import { shringarService } from "@/src/services/shringar/shringar.service";
import type { ShringarItem } from "@/src/types/shringar.types";

type UploadShringarModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (shringarData?: ShringarItem | null) => void;
};

export function UploadShringarModal({ isOpen, onClose, onUploadSuccess }: UploadShringarModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    try {
      setError("");
      setIsSubmitting(true);

      const uploadedData = await shringarService.uploadShringar(selectedFile);

      onUploadSuccess(uploadedData);
      setSelectedFile(null);
      setPreviewUrl(null);
      onClose();
    } catch (err) {
      console.error("Shringar upload error:", err);
      setError("Failed to upload Shringar photo. Please check login authentication.");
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
            className="relative w-full max-w-[500px] rounded-lg border border-[color-mix(in_srgb,var(--color-accent-gold)_38%,var(--color-border))] bg-white p-6 text-left shadow-2xl sm:p-8"
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.98, y: 8 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-[var(--color-soft-cream)] text-[var(--color-temple-maroon)] transition hover:text-[var(--color-warm-saffron)] cursor-pointer"
              onClick={onClose}
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-[var(--color-soft-cream)] text-[var(--color-temple-maroon)] border border-[color-mix(in_srgb,var(--color-accent-gold)_40%,transparent)]">
                <ImagePlus size={22} />
              </span>
              <div>
                <h3 className="font-[var(--font-cormorant),serif] text-2xl font-semibold text-[var(--color-temple-name)]">
                  Upload / Update Shringar
                </h3>
                <p className="text-xs text-[var(--color-secondary-text)]">
                  Upload daily deity Shringar (overwrites previous record).
                </p>
              </div>
            </div>

            {error ? (
              <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-600">
                {error}
              </p>
            ) : null}

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold text-[var(--color-primary-text)]">
                  Select Shringar Image File
                </label>
                <div className="mt-2 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-[var(--color-border)] bg-[var(--color-soft-cream)] p-6 transition hover:border-[var(--color-accent-gold)]">
                  {previewUrl ? (
                    <div className="relative h-48 w-full overflow-hidden rounded-md">
                      <img src={previewUrl} alt="Preview" className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewUrl(null);
                          setSelectedFile(null);
                        }}
                        className="absolute right-2 top-2 rounded-full bg-black/60 p-1.5 text-white transition hover:bg-black"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center cursor-pointer">
                      <Upload className="size-8 text-[var(--color-warm-saffron)]" />
                      <span className="mt-2 text-sm font-semibold text-[var(--color-temple-maroon)]">
                        Click to choose image file
                      </span>
                      <span className="mt-1 text-xs text-[var(--color-secondary-text)]">
                        PNG, JPG, WEBP formats supported
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold text-[var(--color-secondary-text)] hover:bg-[var(--color-soft-cream)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !selectedFile}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-temple-maroon)] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--color-warm-saffron)] disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? "Uploading..." : "Upload Shringar"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
