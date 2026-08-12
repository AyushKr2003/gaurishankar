"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Search, Settings } from "lucide-react";

import { themeCssVariables } from "@/src/constants/theme";

import {
  dashboardActions,
  dashboardMetrics,
  dashboardNavItems,
  dashboardTasks,
  recentActivities,
} from "./dashboard.data";
import { AdminGallerySection } from "./gallery/AdminGallerySection";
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

          <div className="mt-8 hidden border border-[color-mix(in_srgb,var(--color-white)_18%,transparent)] bg-[color-mix(in_srgb,var(--color-white)_8%,transparent)] p-4 lg:block">
            <p className="text-sm font-semibold text-[var(--color-alert-icon)]">
              Today&apos;s Focus
            </p>
            <p className="mt-2 text-sm leading-7 text-[color-mix(in_srgb,var(--color-white)_84%,transparent)]">
              Confirm evening aarti stream, approve seva requests, and publish
              festival notices before 6:00 PM.
            </p>
          </div>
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
                  {activeTab === "Gallery" ? "Gallery Management" : "Admin Overview"}
                </h2>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <label className="flex min-h-11 items-center gap-3 border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-secondary-text)] sm:w-[300px]">
                  <Search aria-hidden="true" size={17} />
                  <span className="sr-only">Search admin records</span>
                  <input
                    className="w-full bg-transparent py-3 outline-none placeholder:text-[var(--color-secondary-text)]"
                    placeholder="Search seva, receipts, notices"
                    type="search"
                  />
                </label>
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
          ) : (
            <div className="bg-white px-5 py-6 sm:px-8 lg:py-8">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {dashboardMetrics.map((metric) => (
                  <article
                    className="border border-[color-mix(in_srgb,var(--color-accent-gold)_38%,var(--color-border))] bg-[var(--color-white)] p-5 shadow-[0_16px_42px_color-mix(in_srgb,var(--color-temple-maroon)_8%,transparent)]"
                    key={metric.label}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-bold text-[var(--color-secondary-text)]">
                          {metric.label}
                        </p>
                        <p className="mt-3 text-3xl font-semibold text-[var(--color-temple-name)]">
                          {metric.value}
                        </p>
                      </div>
                      <span className="inline-flex h-11 w-11 items-center justify-center bg-[color-mix(in_srgb,var(--color-accent-gold)_18%,var(--color-soft-cream))] text-[var(--color-temple-maroon)]">
                        <metric.icon aria-hidden="true" size={21} />
                      </span>
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4 text-sm">
                      <span className="text-[var(--color-secondary-text)]">
                        {metric.detail}
                      </span>
                      <span className="font-bold text-[var(--color-bilva-green)]">
                        {metric.trend}
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
                <section className="border border-[var(--color-border)] bg-[var(--color-white)] p-5 shadow-[0_16px_42px_color-mix(in_srgb,var(--color-temple-maroon)_8%,transparent)] sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-[var(--font-cormorant),serif] text-2xl font-semibold text-[var(--color-temple-name)]">
                        Recent Activity
                      </h3>
                      <p className="mt-1 text-sm text-[var(--color-secondary-text)]">
                        Latest operations from the temple admin workflow.
                      </p>
                    </div>
                    <button
                      className="inline-flex min-h-10 items-center justify-center border border-[var(--color-temple-maroon)] px-4 text-sm font-bold text-[var(--color-temple-maroon)] transition hover:bg-[var(--color-temple-maroon)] hover:text-[var(--color-white)] cursor-pointer"
                      type="button"
                    >
                      View All
                    </button>
                  </div>

                  <div className="mt-6 overflow-hidden border border-[var(--color-border)]">
                    {recentActivities.map((activity) => (
                      <div
                        className="grid gap-3 border-b border-[var(--color-border)] px-4 py-4 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-center"
                        key={activity.title}
                      >
                        <div>
                          <p className="font-semibold text-[var(--color-primary-text)]">
                            {activity.title}
                          </p>
                          <p className="mt-1 text-sm text-[var(--color-secondary-text)]">
                            {activity.meta}
                          </p>
                        </div>
                        <span className="w-fit bg-[color-mix(in_srgb,var(--color-bilva-green)_12%,var(--color-white))] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-bilva-green)]">
                          {activity.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                <aside className="grid gap-6">
                  <section className="border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-soft-cream)_82%,var(--color-white))] p-5 shadow-[0_16px_42px_color-mix(in_srgb,var(--color-temple-maroon)_8%,transparent)] sm:p-6">
                    <h3 className="font-[var(--font-cormorant),serif] text-2xl font-semibold text-[var(--color-temple-name)]">
                      Quick Actions
                    </h3>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      {dashboardActions.map((action) => (
                        <button
                          className="flex min-h-24 flex-col items-start justify-between border border-[var(--color-border)] bg-[var(--color-white)] p-4 text-left text-sm font-bold text-[var(--color-temple-name)] transition hover:border-[var(--color-accent-gold)] hover:text-[var(--color-temple-maroon)] cursor-pointer"
                          key={action.label}
                          type="button"
                          onClick={() => {
                            if (action.label === "Upload Gallery") {
                              setActiveTab("Gallery");
                            }
                          }}
                        >
                          <action.icon
                            aria-hidden="true"
                            className="text-[var(--color-warm-saffron)]"
                            size={20}
                          />
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </section>

                  <section className="border border-[var(--color-border)] bg-[var(--color-white)] p-5 shadow-[0_16px_42px_color-mix(in_srgb,var(--color-temple-maroon)_8%,transparent)] sm:p-6">
                    <h3 className="font-[var(--font-cormorant),serif] text-2xl font-semibold text-[var(--color-temple-name)]">
                      Pending Tasks
                    </h3>
                    <div className="mt-5 grid gap-4">
                      {dashboardTasks.map((task) => (
                        <div
                          className="border-l-4 border-[var(--color-accent-gold)] bg-[var(--color-warm-ivory)] px-4 py-3"
                          key={task.title}
                        >
                          <p className="font-semibold text-[var(--color-primary-text)]">
                            {task.title}
                          </p>
                          <p className="mt-1 text-sm text-[var(--color-secondary-text)]">
                            {task.owner} · {task.due}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </aside>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
