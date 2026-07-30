import { themeCssVariables } from "@/src/constants/theme";

import { campusGuidelines, sevaRates } from "./trust-seva.data";

export function SevaRatesPageContent() {
  return (
    <main
      className="relative overflow-hidden bg-[var(--color-warm-ivory)] pt-48 pb-16 text-[var(--color-primary-text)] sm:pt-52 sm:pb-20 lg:pt-60 lg:pb-24"
      style={themeCssVariables}
    >
      <div
        className="absolute inset-0 opacity-[0.13] [background-image:radial-gradient(circle_at_center,var(--color-accent-gold)_1px,transparent_1.4px)] [background-size:30px_30px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1180px] px-6 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-warm-saffron)]">
            Donation Receipt Required
          </p>
          <h1 className="mt-3 font-[var(--font-noto-devanagari),var(--font-cormorant),serif] text-4xl font-semibold leading-tight text-[var(--color-temple-name)] sm:text-5xl">
            Donation Amount for Spiritual and Auspicious Programs
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base font-semibold leading-8 text-[var(--color-secondary-text)] sm:text-lg">
            Devotees are permitted to conduct programs in the temple campus only
            after receiving a donation receipt.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="border border-[color-mix(in_srgb,var(--color-accent-gold)_42%,var(--color-border))] bg-[var(--color-warm-ivory)] p-5 shadow-[0_18px_55px_color-mix(in_srgb,var(--color-temple-maroon)_10%,transparent)] sm:p-8">
            <h2 className="font-[var(--font-noto-devanagari),var(--font-cormorant),serif] text-3xl font-semibold text-[var(--color-temple-name)]">
              Program Donation List
            </h2>
            <div className="mt-6 overflow-hidden border border-[var(--color-border)]">
              <div className="grid grid-cols-[70px_1fr_110px] bg-[var(--color-temple-maroon)] px-4 py-3 text-sm font-bold text-[var(--color-white)] sm:grid-cols-[90px_1fr_130px]">
                <span>No.</span>
                <span>Program</span>
                <span className="text-right">Donation</span>
              </div>
              {sevaRates.map((item, index) => (
                <div
                  className="grid grid-cols-[70px_1fr_110px] items-start gap-2 border-t border-[var(--color-border)] px-4 py-3 text-sm font-semibold sm:grid-cols-[90px_1fr_130px] sm:text-base"
                  key={item.name}
                >
                  <span className="text-[var(--color-temple-maroon)]">
                    {index + 1}.
                  </span>
                  <span className="leading-7 text-[var(--color-primary-text)]">
                    {item.name}
                  </span>
                  <span className="text-right font-bold text-[var(--color-temple-maroon)]">
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <aside className="border border-[color-mix(in_srgb,var(--color-accent-gold)_42%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-soft-cream)_76%,var(--color-warm-ivory))] p-5 shadow-[0_18px_55px_color-mix(in_srgb,var(--color-temple-maroon)_10%,transparent)] sm:p-8">
            <h2 className="font-[var(--font-noto-devanagari),var(--font-cormorant),serif] text-3xl font-semibold text-[var(--color-temple-name)]">
              Important Notice
            </h2>
            <ul className="mt-5 grid gap-3 text-sm font-semibold leading-7 text-[var(--color-secondary-text)]">
              {campusGuidelines.map((guideline) => (
                <li
                  className="border-b border-[var(--color-border)] pb-3 last:border-b-0 last:pb-0"
                  key={guideline}
                >
                  {guideline}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </main>
  );
}
