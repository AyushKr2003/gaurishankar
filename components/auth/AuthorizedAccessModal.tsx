"use client";

import { authService } from "@/src/services";
import { getApiErrorMessage } from "@/src/utils/apiError";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, LockKeyhole, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";

import { themeCssVariables } from "@/src/constants/theme";
import type { AuthStep, LoginFormValues } from "@/src/types/auth";

import { LoginForm } from "./LoginForm";
import { OtpForm } from "./OtpForm";



export function AuthorizedAccessModal() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<AuthStep>("login");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [otpEmail, setOtpEmail] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("login") === "required") {
        setIsOpen(true);
      }
    }
  }, []);

  const resetAuthState = useCallback(() => {
    setStep("login");
    setError("");
    setIsLoading(false);
    setIsResending(false);
    setOtpEmail("");
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    resetAuthState();
  }, [resetAuthState]);

  const handleLogin = async (values: LoginFormValues) => {
    try {
      setError("");
      setIsLoading(true);

      const response = await authService.login(values);
      console.log(response);

      if (response.data?.requiresOtp) {
        setOtpEmail(response.data.email);
        setStep("otp");
        return;
      }

      handleSuccessfulLogin();
    } catch (error) {
     setError(getApiErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

 const handleVerifyOtp = async (otp: string) => {
  try {
    setError("");
    setIsLoading(true);

    const response = await authService.verifyLoginOtp({
      otp,
    });

    console.log("Verify Response:", response);

    handleSuccessfulLogin();
  } catch (error) {
    setError(getApiErrorMessage(error));
  } finally {
    setIsLoading(false);
  }
};

  const handleResendOtp = () => {
    setError("");
    setIsResending(false);
    // TODO: Connect requestOtp() here when API integration starts.
  };

  const handleSuccessfulLogin = () => {
    closeModal();
    if (typeof window !== "undefined") {
      localStorage.setItem("admin_auth", "true");
    }
    router.push("/dashboard");
  };

  const handleBackToLogin = () => {
    setStep("login");
    setError("");
    setOtpEmail("");
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeModal, isOpen]);

  const modal = (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[11000] grid place-items-center overflow-y-auto bg-[color-mix(in_srgb,var(--color-primary-text)_86%,transparent)] p-4 backdrop-blur-md"
          style={themeCssVariables}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="authorized-access-title"
          onClick={closeModal}
        >
          <motion.div
            className="relative w-full max-w-[500px] rounded-lg border border-[color-mix(in_srgb,var(--color-accent-gold)_38%,var(--color-border))] bg-[var(--color-warm-ivory)] p-6 text-left shadow-[0_28px_90px_color-mix(in_srgb,var(--color-primary-text)_24%,transparent)] sm:p-8"
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.98, y: 8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-[var(--color-soft-cream)] text-[var(--color-temple-maroon)] shadow-sm transition hover:text-[var(--color-warm-saffron)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)]"
              aria-label="Close Authorized Access"
              onClick={closeModal}
            >
              <X aria-hidden="true" size={20} />
            </button>

            <div className="grid size-13 place-items-center rounded-full border border-[color-mix(in_srgb,var(--color-accent-gold)_45%,transparent)] bg-[var(--color-soft-cream)] text-[var(--color-temple-maroon)] shadow-[0_16px_34px_color-mix(in_srgb,var(--color-temple-maroon)_12%,transparent)]">
              <LockKeyhole aria-hidden="true" size={23} />
            </div>

            <h2
              id="authorized-access-title"
              className="mt-6 font-[var(--font-cormorant),serif] text-3xl font-semibold leading-tight text-[var(--color-temple-name)] sm:text-4xl"
            >
              Authorized Access
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--color-secondary-text)] sm:text-base">
              This portal is exclusively for authorized temple administration. Please sign in to continue.
            </p>

            {step === "otp" ? (
              <OtpForm
                email={otpEmail}
                error={error}
                isLoading={isLoading}
                isResending={isResending}
                onBack={handleBackToLogin}
                onResend={handleResendOtp}
                onSubmit={handleVerifyOtp}
              />
            ) : (
              <LoginForm error={error} isLoading={isLoading} onSubmit={handleLogin} />
            )}

            <p className="mt-5 text-center text-xs font-medium text-[var(--color-secondary-text)]">
              Secure &bull; Encrypted &bull; Authorized Personnel Only
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  const portalRoot = typeof document === "undefined" ? null : document.body;

  return (
    <>
      <button
        type="button"
        className="mt-2 inline-flex w-fit cursor-pointer items-center gap-1.5 text-[11px] font-medium text-[color-mix(in_srgb,var(--color-white)_56%,transparent)] opacity-60 transition duration-200 hover:text-[var(--color-alert-icon)] hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-alert-icon)]"
        onClick={() => setIsOpen(true)}
      >
        <Lock aria-hidden="true" size={11} />
        Authorized Access
      </button>
      {portalRoot ? createPortal(modal, portalRoot) : modal}
    </>
  );
}
