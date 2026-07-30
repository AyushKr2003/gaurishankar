"use client";

import type { ChangeEvent, ClipboardEvent, FormEvent, KeyboardEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

type OtpFormProps = {
  email: string;
  error: string;
  isLoading: boolean;
  isResending: boolean;
  onBack: () => void;
  onResend: () => void;
  onSubmit: (otp: string) => void;
};

const OTP_LENGTH = 6;
const RESEND_SECONDS = 60;

export function OtpForm({
  email,
  error,
  isLoading,
  isResending,
  onBack,
  onResend,
  onSubmit,
}: OtpFormProps) {
  const [otp, setOtp] = useState(Array<string>(OTP_LENGTH).fill(""));
  const [secondsRemaining, setSecondsRemaining] = useState(RESEND_SECONDS);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const otpValue = useMemo(() => otp.join(""), [otp]);
  const isBusy = isLoading || isResending;
  const canResend = secondsRemaining === 0 && !isBusy;

  useEffect(() => {
    if (secondsRemaining === 0) {
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsRemaining((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [secondsRemaining]);

  const updateOtp = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const nextOtp = [...otp];
    nextOtp[index] = digit;
    setOtp(nextOtp);

    if (digit && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleChange =
    (index: number) => (event: ChangeEvent<HTMLInputElement>) => {
      updateOtp(index, event.target.value);
    };

  const handleKeyDown =
    (index: number) => (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Backspace" && !otp[index] && index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();

    const pastedOtp = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH)
      .split("");

    if (!pastedOtp.length) {
      return;
    }

    const nextOtp = Array<string>(OTP_LENGTH).fill("");
    pastedOtp.forEach((digit, index) => {
      nextOtp[index] = digit;
    });
    setOtp(nextOtp);
    inputsRef.current[Math.min(pastedOtp.length, OTP_LENGTH) - 1]?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (otpValue.length === OTP_LENGTH) {
      onSubmit(otpValue);
    }
  };

  const handleResend = () => {
    if (!canResend) {
      return;
    }

    onResend();
    setSecondsRemaining(RESEND_SECONDS);
    setOtp(Array<string>(OTP_LENGTH).fill(""));
    inputsRef.current[0]?.focus();
  };

  return (
    <form className="mt-7 space-y-5" aria-label="Verify login OTP" onSubmit={handleSubmit}>
      <div>
        <label className="block text-sm font-semibold text-[var(--color-primary-text)]">
          Enter 6 Digit OTP
        </label>
        <p className="mt-2 text-sm leading-6 text-[var(--color-secondary-text)]">
          We sent a verification code to {email || "your email address"}.
        </p>
        <div className="mt-4 grid grid-cols-6 gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(element) => {
                inputsRef.current[index] = element;
              }}
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? "one-time-code" : "off"}
              maxLength={1}
              value={digit}
              aria-label={`OTP digit ${index + 1}`}
              disabled={isBusy}
              onChange={handleChange(index)}
              onKeyDown={handleKeyDown(index)}
              onPaste={handlePaste}
              className="h-12 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-white)] text-center text-lg font-bold text-[var(--color-primary-text)] outline-none transition focus:border-[var(--color-accent-gold)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-accent-gold)_22%,transparent)] disabled:cursor-not-allowed disabled:opacity-70"
            />
          ))}
        </div>
      </div>

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isBusy || otpValue.length !== OTP_LENGTH}
        className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-lg bg-[var(--color-temple-maroon)] px-5 text-sm font-bold text-[var(--color-white)] shadow-[0_14px_30px_color-mix(in_srgb,var(--color-temple-maroon)_20%,transparent)] transition duration-200 hover:bg-[var(--color-warm-saffron)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isLoading ? "Verifying..." : "Verify OTP"}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
        <button
          type="button"
          className="cursor-pointer text-[var(--color-temple-maroon)] transition hover:text-[var(--color-warm-saffron)] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isBusy}
          onClick={onBack}
        >
          Back to Login
        </button>
        <button
          type="button"
          className="cursor-pointer text-[var(--color-temple-maroon)] transition hover:text-[var(--color-warm-saffron)] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={!canResend}
          onClick={handleResend}
        >
          {canResend ? "Resend OTP" : `Resend in ${secondsRemaining}s`}
        </button>
      </div>
    </form>
  );
}
