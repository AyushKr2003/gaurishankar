"use client";

import type { FormEvent } from "react";

import type { LoginFormValues } from "@/src/types/auth";

type LoginFormProps = {
  error: string;
  isLoading: boolean;
  onSubmit: (values: LoginFormValues) => void;
};

export function LoginForm({ error, isLoading, onSubmit }: LoginFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    onSubmit({
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    });
  };

  return (
    <form
      className="mt-7 space-y-5"
      aria-label="Authorized access sign in"
      onSubmit={handleSubmit}
    >
      <div>
        <label
          htmlFor="authorized-access-email"
          className="block text-sm font-semibold text-[var(--color-primary-text)]"
        >
          Email Address
        </label>
        <input
          id="authorized-access-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={isLoading}
          className="mt-2 h-12 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-white)] px-4 text-sm text-[var(--color-primary-text)] outline-none transition focus:border-[var(--color-accent-gold)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-accent-gold)_22%,transparent)] disabled:cursor-not-allowed disabled:opacity-70"
        />
      </div>

      <div>
        <label
          htmlFor="authorized-access-password"
          className="block text-sm font-semibold text-[var(--color-primary-text)]"
        >
          Password
        </label>
        <input
          id="authorized-access-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          disabled={isLoading}
          className="mt-2 h-12 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-white)] px-4 text-sm text-[var(--color-primary-text)] outline-none transition focus:border-[var(--color-accent-gold)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-accent-gold)_22%,transparent)] disabled:cursor-not-allowed disabled:opacity-70"
        />
      </div>

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isLoading}
        className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-lg bg-[var(--color-temple-maroon)] px-5 text-sm font-bold text-[var(--color-white)] shadow-[0_14px_30px_color-mix(in_srgb,var(--color-temple-maroon)_20%,transparent)] transition duration-200 hover:bg-[var(--color-warm-saffron)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isLoading ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
}
