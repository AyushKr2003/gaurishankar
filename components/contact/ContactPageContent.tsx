import { ExternalLink } from "lucide-react";

import { themeCssVariables } from "@/src/constants/theme";

import {
  contactDetails,
  googleMapEmbedSrc,
  socialLinks,
  templeAddress,
} from "./contact.data";

export function ContactPageContent() {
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
          <h1 className="font-[var(--font-cormorant),serif] text-4xl font-semibold leading-tight text-[var(--color-temple-name)] sm:text-5xl">
            Contact
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-[var(--color-secondary-text)] sm:text-lg">
            Reach Shri GauriShankar Baikunthnath Dham for darshan, seva,
            temple information, and devotee support.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <section
            className="border border-[color-mix(in_srgb,var(--color-accent-gold)_42%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-soft-cream)_76%,var(--color-warm-ivory))] p-6 shadow-[0_18px_55px_color-mix(in_srgb,var(--color-temple-maroon)_10%,transparent)] sm:p-8"
            aria-labelledby="contact-details-title"
          >
            <h2
              id="contact-details-title"
              className="font-[var(--font-cormorant),serif] text-3xl font-semibold text-[var(--color-temple-name)]"
            >
              Temple Details
            </h2>

            <div className="mt-6 grid gap-4">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <a
                    className="grid grid-cols-[auto_1fr] gap-4 border-b border-[var(--color-border)] pb-4 transition hover:text-[var(--color-warm-saffron)]"
                    href={detail.href}
                    key={detail.label}
                    target={detail.href.startsWith("http") ? "_blank" : undefined}
                    rel={detail.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    <span className="grid size-12 place-items-center bg-[var(--color-temple-maroon)] text-[var(--color-warm-ivory)]">
                      <Icon aria-hidden="true" size={21} />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-warm-saffron)]">
                        {detail.label}
                      </span>
                      <span className="mt-1 block text-sm font-semibold leading-7 text-[var(--color-primary-text)]">
                        {detail.value}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-8">
              <h2 className="font-[var(--font-cormorant),serif] text-3xl font-semibold text-[var(--color-temple-name)]">
                Official Social Media
              </h2>
              <div className="mt-5 flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      className="inline-flex h-11 items-center gap-2 border border-[var(--color-border)] bg-[var(--color-warm-ivory)] px-4 text-sm font-semibold text-[var(--color-temple-maroon)] transition hover:border-[var(--color-accent-gold)] hover:text-[var(--color-warm-saffron)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)]"
                      href={social.href}
                      key={social.label}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Icon aria-hidden="true" size={18} />
                      {social.label}
                      <ExternalLink aria-hidden="true" size={14} />
                    </a>
                  );
                })}
              </div>
            </div>
          </section>

          <section
            className="min-h-[460px] overflow-hidden border border-[color-mix(in_srgb,var(--color-accent-gold)_42%,var(--color-border))] bg-[var(--color-soft-cream)] shadow-[0_18px_55px_color-mix(in_srgb,var(--color-temple-maroon)_10%,transparent)]"
            aria-label={`Google map for ${templeAddress}`}
          >
            <iframe
              className="h-full min-h-[460px] w-full"
              src={googleMapEmbedSrc}
              title="Google Map - Shri GauriShankar Baikunthnath Dham"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </section>
        </div>
      </div>
    </main>
  );
}
