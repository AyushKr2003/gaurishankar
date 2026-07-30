import { Phone } from "lucide-react";

import { themeCssVariables } from "@/src/constants/theme";

import { committeeMembers, donationDetails } from "./trust-seva.data";

export function TrustSevaPageContent() {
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
            Registration No. 3124
          </p>
          <h1 className="mt-3 font-[var(--font-noto-devanagari),var(--font-cormorant),serif] text-4xl font-semibold leading-tight text-[var(--color-temple-name)] sm:text-5xl">
            Shri GauriShankar Mandir Trust Committee
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base font-semibold leading-8 text-[var(--color-secondary-text)] sm:text-lg">
            Gaighat, Patna-7 | Operated by Bihar State Religious Trust Board,
            Government of Bihar
          </p>
        </div>

        <section className="mt-12 border border-[color-mix(in_srgb,var(--color-accent-gold)_42%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-soft-cream)_76%,var(--color-warm-ivory))] p-5 shadow-[0_18px_55px_color-mix(in_srgb,var(--color-temple-maroon)_10%,transparent)] sm:p-8">
          <h2 className="font-[var(--font-noto-devanagari),var(--font-cormorant),serif] text-3xl font-semibold text-[var(--color-temple-name)]">
            Committee Members and Contact
          </h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {committeeMembers.map((member) => (
              <article
                className="border border-[var(--color-border)] bg-[var(--color-warm-ivory)] p-5"
                key={`${member.role}-${member.name}`}
              >
                <p className="text-sm font-bold text-[var(--color-temple-maroon)]">
                  {member.role}
                </p>
                <h3 className="mt-2 text-xl font-bold text-[var(--color-primary-text)]">
                  {member.name}
                </h3>
                {member.detail ? (
                  <p className="mt-1 text-sm font-semibold leading-6 text-[var(--color-secondary-text)]">
                    {member.detail}
                  </p>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  {member.phones.map((phone) => (
                    <a
                      className="inline-flex h-9 items-center gap-2 border border-[var(--color-border)] bg-[var(--color-white)] px-3 text-sm font-bold text-[var(--color-temple-maroon)] transition hover:border-[var(--color-accent-gold)] hover:text-[var(--color-warm-saffron)]"
                      href={`tel:${phone}`}
                      key={phone}
                    >
                      <Phone aria-hidden="true" size={15} />
                      {phone}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 border border-[color-mix(in_srgb,var(--color-accent-gold)_42%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-soft-cream)_76%,var(--color-warm-ivory))] p-5 shadow-[0_18px_55px_color-mix(in_srgb,var(--color-temple-maroon)_10%,transparent)] sm:p-8">
          <h2 className="font-[var(--font-noto-devanagari),var(--font-cormorant),serif] text-3xl font-semibold text-[var(--color-temple-name)]">
            Donation for Temple Renovation
          </h2>
          <dl className="mt-6 grid gap-4 text-sm font-semibold leading-7 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-[var(--color-warm-saffron)]">Bank</dt>
              <dd>{donationDetails.bank}</dd>
            </div>
            <div>
              <dt className="text-[var(--color-warm-saffron)]">S.B. A/C No.</dt>
              <dd className="text-lg font-bold text-[var(--color-temple-maroon)]">
                {donationDetails.accountNumber}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--color-warm-saffron)]">IFSC Code</dt>
              <dd className="text-lg font-bold text-[var(--color-temple-maroon)]">
                {donationDetails.ifsc}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--color-warm-saffron)]">Pay Phone</dt>
              <dd>
                <a
                  className="text-lg font-bold text-[var(--color-temple-maroon)] transition hover:text-[var(--color-warm-saffron)]"
                  href={`tel:${donationDetails.payPhone}`}
                >
                  {donationDetails.payPhone}
                </a>
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}
