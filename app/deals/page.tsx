"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";

const SOPHIE_AVATAR =
  "https://lh3.googleusercontent.com/aida/ALJJyrBOxVcbG9GXcpYH3XzLc6qfSm7ea8aFrZUhIYz2GeerSZwjcaumKAmiEruli2T8MQzIMboKDAhqwLjmwDVHHbQQRTQUPZwG-ae_bQ0d8cd_uNB8-3nBni-3HVET6iha49o9DCwxsmO79_VSjFus5ilpdy-NmHQ0CfdAPkY8Fz4GbCdS3-UUo_yaLzty0i39lIJetiseVY3P-OauepR271eTpUgYC6HboywkDQa8cSF-WOYng_-f";
const HANNAH_AVATAR =
  "https://lh3.googleusercontent.com/aida/ALJJyrCkLQBTqpLYzybgaw-ZN6ndl_0BYFoVKfdBVv8mLBf_Jp-32a69XOWub7QlhWG5CDrixGyacn1PPN3LBzt-Uv8eDz9FBAsrrRqcWWaZ6-_1P-dlZQwFxZwqz8KVNGpXdAHTIta-1vqdkVp1akJWokmhZ3XefuNhyZ7lcXr9y4RqgvAttA-r6XxyccSgO3Utf53WYe1StTCPd0AwsEwvIUtFbGkaHq64FWbe3tQEJtYU9rQobtC9HNY4";

export default function DealsPipelinePage() {
  const [drawerOpen, setDrawerOpen] = useState(true);

  return (
    <AppShell>
      <div className="flex-1 flex min-w-0">
        <main className="flex-1 min-w-0 p-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface">
                Deals pipeline
              </h1>
              <p className="text-[14px] leading-[20px] text-on-surface-secondary">
                14 open deals · $148,200.00 total pipeline value
              </p>
            </div>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              <span className="font-label text-[14px] leading-[20px] font-medium">
                New deal
              </span>
            </button>
          </div>

          {/* 5-Column Kanban Board */}
          <div className="overflow-x-auto pb-2">
            <div className="grid grid-cols-5 gap-4 items-start min-w-[1220px]">
              {/* Lead */}
              <section className="bg-surface-subtle border border-outline rounded-md p-3 flex flex-col gap-3">
                <header className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Lead
                    </h2>
                    <span className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                      2
                    </span>
                  </div>
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary tabular-nums">
                    $27.5k
                  </span>
                </header>

                <article className="bg-surface border border-outline rounded-md p-3.5 flex flex-col gap-2.5 hover:border-outline-strong">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Fleet Portal Setup
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-surface-muted text-on-surface-muted font-label text-[12px] leading-[16px] font-medium tabular-nums shrink-0">
                      20%
                    </span>
                  </div>
                  <p className="text-[12px] leading-[16px] text-on-surface-secondary">
                    Fremantle Marine Supply
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-outline">
                    <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                      $19,500
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[12px] leading-[16px] text-on-surface-tertiary">
                        12 Jan
                      </span>
                      <img
                        src={SOPHIE_AVATAR}
                        alt="Sophie Bennett"
                        className="w-6 h-6 rounded-full object-cover border border-outline"
                      />
                    </div>
                  </div>
                </article>

                <article className="bg-surface border border-outline rounded-md p-3.5 flex flex-col gap-2.5 hover:border-outline-strong">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Brand Refresh
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-surface-muted text-on-surface-muted font-label text-[12px] leading-[16px] font-medium tabular-nums shrink-0">
                      25%
                    </span>
                  </div>
                  <p className="text-[12px] leading-[16px] text-on-surface-secondary">
                    Yarra Valley Botanics
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-outline">
                    <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                      $8,000
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[12px] leading-[16px] text-on-surface-tertiary">
                        18 Jan
                      </span>
                      <img
                        src={HANNAH_AVATAR}
                        alt="Hannah Reid"
                        className="w-6 h-6 rounded-full object-cover border border-outline"
                      />
                    </div>
                  </div>
                </article>
              </section>

              {/* Qualified */}
              <section className="bg-surface-subtle border border-outline rounded-md p-3 flex flex-col gap-3">
                <header className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Qualified
                    </h2>
                    <span className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                      1
                    </span>
                  </div>
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary tabular-nums">
                    $32.0k
                  </span>
                </header>

                <article className="bg-surface border border-outline rounded-md p-3.5 flex flex-col gap-2.5 hover:border-outline-strong">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      CRM Migration
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-[12px] leading-[16px] font-medium tabular-nums shrink-0">
                      45%
                    </span>
                  </div>
                  <p className="text-[12px] leading-[16px] text-on-surface-secondary">
                    Adelaide Solar Works
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-outline">
                    <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                      $32,000
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[12px] leading-[16px] text-on-surface-tertiary">
                        22 Dec
                      </span>
                      <img
                        src={HANNAH_AVATAR}
                        alt="Hannah Reid"
                        className="w-6 h-6 rounded-full object-cover border border-outline"
                      />
                    </div>
                  </div>
                </article>
              </section>

              {/* Proposal */}
              <section className="bg-surface-subtle border border-outline rounded-md p-3 flex flex-col gap-3">
                <header className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Proposal
                    </h2>
                    <span className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                      2
                    </span>
                  </div>
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary tabular-nums">
                    $42.0k
                  </span>
                </header>

                <article className="bg-surface border border-outline rounded-md p-3.5 flex flex-col gap-2.5 hover:border-outline-strong">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Wholesale Portal
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-[12px] leading-[16px] font-medium tabular-nums shrink-0">
                      65%
                    </span>
                  </div>
                  <p className="text-[12px] leading-[16px] text-on-surface-secondary">
                    Southern Cross Coffee
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-outline">
                    <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                      $24,000
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[12px] leading-[16px] text-on-surface-tertiary">
                        20 Dec
                      </span>
                      <img
                        src={SOPHIE_AVATAR}
                        alt="Sophie Bennett"
                        className="w-6 h-6 rounded-full object-cover border border-outline"
                      />
                    </div>
                  </div>
                </article>

                <article className="bg-surface border border-outline rounded-md p-3.5 flex flex-col gap-2.5 hover:border-outline-strong">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Studio Retainer
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-[12px] leading-[16px] font-medium tabular-nums shrink-0">
                      60%
                    </span>
                  </div>
                  <p className="text-[12px] leading-[16px] text-on-surface-secondary">
                    Bayside Architecture
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-outline">
                    <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                      $18,000
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[12px] leading-[16px] text-on-surface-tertiary">
                        28 Dec
                      </span>
                      <img
                        src={SOPHIE_AVATAR}
                        alt="Sophie Bennett"
                        className="w-6 h-6 rounded-full object-cover border border-outline"
                      />
                    </div>
                  </div>
                </article>
              </section>

              {/* Negotiation */}
              <section className="bg-surface-subtle border border-outline rounded-md p-3 flex flex-col gap-3">
                <header className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Negotiation
                    </h2>
                    <span className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                      1
                    </span>
                  </div>
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary tabular-nums">
                    $42.5k
                  </span>
                </header>

                {/* Selected Card */}
                <article
                  onClick={() => setDrawerOpen(true)}
                  className="bg-surface border-2 border-primary rounded-md p-3.5 flex flex-col gap-2.5 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Q1 Enterprise Rollout
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-[12px] leading-[16px] font-medium tabular-nums shrink-0">
                      80%
                    </span>
                  </div>
                  <p className="text-[12px] leading-[16px] text-on-surface-secondary text-balance">
                    Harbourview Logistics Pty Ltd
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-outline">
                    <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                      $42,500
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[12px] leading-[16px] text-on-surface-tertiary">
                        10 Dec
                      </span>
                      <img
                        src={HANNAH_AVATAR}
                        alt="Hannah Reid"
                        className="w-6 h-6 rounded-full object-cover border border-outline"
                      />
                    </div>
                  </div>
                </article>
              </section>

              {/* Won / Lost */}
              <section className="bg-surface-subtle border border-outline rounded-md p-3 flex flex-col gap-3">
                <header className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Won / Lost
                    </h2>
                    <span className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                      2
                    </span>
                  </div>
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-accent-soft tabular-nums">
                    $14.3k
                  </span>
                </header>

                <article className="bg-surface border border-outline rounded-md p-3.5 flex flex-col gap-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Solar Dispatch App
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-accent-soft text-on-accent-soft font-label text-[12px] leading-[16px] font-medium shrink-0">
                      Won
                    </span>
                  </div>
                  <p className="text-[12px] leading-[16px] text-on-surface-secondary">
                    Adelaide Solar Works
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-outline">
                    <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                      $9,680
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[12px] leading-[16px] text-on-surface-tertiary">
                        20 Nov
                      </span>
                      <img
                        src={HANNAH_AVATAR}
                        alt="Hannah Reid"
                        className="w-6 h-6 rounded-full object-cover border border-outline"
                      />
                    </div>
                  </div>
                </article>

                <article className="bg-surface border border-outline rounded-md p-3.5 flex flex-col gap-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface-secondary">
                      POS Integration
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-danger-soft text-on-danger-soft font-label text-[12px] leading-[16px] font-medium shrink-0">
                      Lost
                    </span>
                  </div>
                  <p className="text-[12px] leading-[16px] text-on-surface-secondary">
                    Melbourne Roasters Co
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-outline">
                    <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface-secondary tabular-nums">
                      $4,620
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[12px] leading-[16px] text-on-surface-secondary">
                        14 Nov
                      </span>
                      <img
                        src={SOPHIE_AVATAR}
                        alt="Sophie Bennett"
                        className="w-6 h-6 rounded-full object-cover border border-outline"
                      />
                    </div>
                  </div>
                </article>
              </section>
            </div>
          </div>
        </main>

        {/* Deal Detail Drawer (Floating Surface) */}
        {drawerOpen && (
          <aside
            aria-label="Deal detail drawer"
            className="w-[340px] shrink-0 bg-surface border-l border-outline shadow-sm p-6 flex flex-col gap-5"
          >
            <header className="flex items-start justify-between gap-3 pb-4 border-b border-outline">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-[12px] leading-[16px] font-medium">
                  Negotiation · 80%
                </span>
                <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface mt-2">
                  Q1 Enterprise Rollout
                </h2>
                <p className="text-[14px] leading-[20px] text-on-surface-secondary">
                  Harbourview Logistics Pty Ltd
                </p>
              </div>
              <button
                type="button"
                aria-label="Close drawer"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-on-surface-secondary hover:bg-surface-muted hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">Deal value</p>
                <p className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface tabular-nums">
                  $42,500.00
                </p>
              </div>
              <div>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">Expected close</p>
                <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                  10 Dec 2026
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-2 border-t border-outline">
              <h3 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                Linked quotes
              </h3>
              <div className="border border-outline rounded-md p-3 flex items-center justify-between gap-2 bg-surface-subtle">
                <div>
                  <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                    QT-1082
                  </p>
                  <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                    $42,500.00 incl. GST · Sent
                  </p>
                </div>
                <Link
                  href="/quotes"
                  className="font-label text-[12px] leading-[16px] font-medium text-on-primary-soft hover:underline"
                >
                  Open
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 border-t border-outline">
              <h3 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                Activity log
              </h3>
              <ul className="flex flex-col gap-3">
                <li className="flex items-start gap-2.5">
                  <img
                    src={HANNAH_AVATAR}
                    alt="Hannah Reid"
                    className="w-6 h-6 rounded-full object-cover border border-outline mt-0.5"
                  />
                  <div>
                    <p className="text-[14px] leading-[20px] text-on-surface">
                      Contract redlines reviewed with Liam Gallagher
                    </p>
                    <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                      Yesterday, 4:15 PM
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <img
                    src={SOPHIE_AVATAR}
                    alt="Sophie Bennett"
                    className="w-6 h-6 rounded-full object-cover border border-outline mt-0.5"
                  />
                  <div>
                    <p className="text-[14px] leading-[20px] text-on-surface">
                      Quote QT-1082 shared via client link
                    </p>
                    <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                      01 Dec 2026
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-auto pt-4 border-t border-outline flex items-center gap-2">
              <Link
                href="/invoices/new"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-[14px] leading-[20px] font-medium"
              >
                <span>Mark won &amp; invoice</span>
              </Link>
            </div>
          </aside>
        )}
      </div>
    </AppShell>
  );
}
