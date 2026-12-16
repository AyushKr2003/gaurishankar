"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Settings } from "lucide-react"; // Search icon: add back with the hidden search box

import { themeCssVariables } from "@/src/constants/theme";

import { dashboardNavItems } from "./dashboard.data";
import { AdminEventsSection } from "./events/AdminEventsSection";
import { AdminGallerySection } from "./gallery/AdminGallerySection";
import { AdminOverview } from "./overview/AdminOverview";
import { AdminShringarSection } from "./shringar/AdminShringarSection";

export function AdminDashboard() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState("Overview");

  useEffect(() => {
    const auth = localStorage.getItem("admin_auth");
    if (auth === "true") {
      setIsAuthorized(true);
    } else {
      setIsAuthorized(false);
      router.replace("/?login=required");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    router.replace("/");
  };

  if (isAuthorized === null || !isAuthorized) {
    return (
      <div
        className="grid min-h-screen place-items-center bg-white text-[var(--color-primary-text)]"
        style={themeCssVariables}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="size-10 animate-spin rounded-full border-4 border-[var(--color-accent-gold)] border-t-[var(--color-temple-maroon)]" />
          <p className="font-medium text-[var(--color-secondary-text)]">
            Verifying authorized admin access...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main
      className="min-h-screen bg-white text-[var(--color-primary-text)]"
      style={themeCssVariables}
    >
      <div className="grid min-h-screen lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* Sidebar */}
        <aside className="border-b border-[var(--color-border)] bg-[var(--color-temple-maroon)] px-5 py-5 text-[var(--color-white)] lg:border-b-0 lg:border-r lg:border-[color-mix(in_srgb,var(--color-accent-gold)_34%,var(--color-temple-maroon))]">
          <div className="flex items-center justify-between gap-4 lg:block">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-alert-icon)]">
                Mandir Admin
              </p>
              <h1 className="mt-2 font-[var(--font-cormorant),serif] text-2xl font-semibold leading-tight">
                GauriShankar Dashboard
              </h1>
            </div>
            <button
              className="inline-flex h-10 w-10 items-center justify-center border border-[color-mix(in_srgb,var(--color-white)_28%,transparent)] text-[var(--color-white)] transition hover:bg-[color-mix(in_srgb,var(--color-white)_12%,transparent)] lg:hidden cursor-pointer"
              type="button"
              title="Settings"
            >
              <Settings aria-hidden="true" size={18} />
            </button>
          </div>

          <nav className="mt-6 flex gap-2 overflow-x-auto pb-1 lg:mt-10 lg:grid lg:gap-2 lg:overflow-visible lg:pb-0">
            {dashboardNavItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setActiveTab(item.label)}
                className={`inline-flex shrink-0 items-center gap-3 px-4 py-3 text-sm font-semibold transition cursor-pointer ${
                  activeTab === item.label
                    ? "bg-[var(--color-alert-icon)] text-[var(--color-temple-name)]"
                    : "text-[color-mix(in_srgb,var(--color-white)_86%,transparent)] hover:bg-[color-mix(in_srgb,var(--color-white)_10%,transparent)]"
                }`}
              >
                <item.icon aria-hidden="true" size={18} />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Today's Focus (sample text) hidden for now
          <div className="mt-8 hidden border border-[color-mix(in_srgb,var(--color-white)_18%,transparent)] bg-[color-mix(in_srgb,var(--color-white)_8%,transparent)] p-4 lg:block">
            <p className="text-sm font-semibold text-[var(--color-alert-icon)]">
              Today&apos;s Focus
            </p>
            <p className="mt-2 text-sm leading-7 text-[color-mix(in_srgb,var(--color-white)_84%,transparent)]">
              Confirm evening aarti stream, approve seva requests, and publish
              festival notices before 6:00 PM.
            </p>
          </div>
          */}
        </aside>

        {/* Main Content Area */}
        <section className="min-w-0 bg-white">
          {/* Header */}
          <header className="border-b border-[var(--color-border)] bg-white px-5 py-4 sm:px-8">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--color-warm-saffron)]">
                  Control Room
                </p>
                <h2 className="mt-2 font-[var(--font-cormorant),serif] text-3xl font-semibold leading-tight text-[var(--color-temple-name)] sm:text-4xl">
                  {activeTab === "Gallery"
                    ? "Gallery Management"
                    : activeTab === "Events"
                      ? "Events Management"
                      : "Admin Overview"}
                </h2>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {/* Search (not connected yet) hidden for now
                <label className="flex min-h-11 items-center gap-3 border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-secondary-text)] sm:w-[300px]">
                  <Search aria-hidden="true" size={17} />
                  <span className="sr-only">Search admin records</span>
                  <input
                    className="w-full bg-transparent py-3 outline-none placeholder:text-[var(--color-secondary-text)]"
                    placeholder="Search seva, receipts, notices"
                    type="search"
                  />
                </label>
                */}
                <button
                  className="inline-flex min-h-11 items-center justify-center gap-2 bg-[var(--color-temple-maroon)] px-4 text-sm font-bold text-[var(--color-white)] transition hover:bg-[var(--color-donate-hover)] cursor-pointer"
                  type="button"
                  onClick={handleLogout}
                >
                  <LogOut aria-hidden="true" size={17} />
                  Logout
                </button>
              </div>
            </div>
          </header>

          {/* Body Content based on Active Tab */}
          {activeTab === "Gallery" ? (
            <AdminGallerySection />
          ) : activeTab === "Shringar" ? (
            <AdminShringarSection />
          ) : activeTab === "Events" ? (
            <AdminEventsSection />
          ) : (
            <AdminOverview onNavigate={setActiveTab} />
          )}
        </section>
      </div>
    </main>
  );
}
