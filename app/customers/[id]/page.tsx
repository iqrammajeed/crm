"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";

type TabKey = "overview" | "deals" | "invoices" | "notes" | "files";

export default function CustomerDetailPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "deals", label: "Deals (2)" },
    { key: "invoices", label: "Invoices (4)" },
    { key: "notes", label: "Notes" },
    { key: "files", label: "Files" },
  ];

  return (
    <AppShell>
      {/* Contextual Detail Header */}
      <header className="h-16 bg-surface border-b border-outline px-6 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <Link
            href="/customers"
            aria-label="Back to customers"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-on-surface-secondary hover:bg-surface-muted hover:text-on-surface transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <div className="flex items-center gap-2.5">
            <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
              Southern Cross Coffee Roasters
            </span>
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-soft text-on-accent-soft"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-label text-[12px] leading-[16px] font-medium">Active</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/invoices/new"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span className="font-label text-[14px] leading-[20px] font-medium">
              New invoice
            </span>
          </Link>
        </div>
      </header>

      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1368px] w-full mx-auto items-start">
        {/* Left Column: Contact Card & Account Health */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          {/* Contact Card */}
          <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrBxtic8PtwZDJrF15QYt0qkPvQ0Kd_Imb8jVQM59g_VmfFai6GEJqJ0hG3Q2XgGWXFiO78gWDkJxmwHJaStPmvjA_C_KpB9feRHvznR-WcJynhGu3sNV2vawm3FJQrS1NgJ0ruGF1FnIML7bf6L-65xGk_2qGFaBxysue5a37uP3kkKpeqt3qwLVkydVIAX__MpdxTcNIj1Vd-1K0CpFJu0HWiJlyUFqqJad93Fs3GaSTNmEAY9pLn4"
                alt="Claire Nguyen"
                className="w-14 h-14 rounded-full object-cover border border-outline shrink-0"
              />
              <div>
                <h1 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  Claire Nguyen
                </h1>
                <p className="text-[14px] leading-[20px] text-on-surface-secondary">
                  Head of Operations
                </p>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                  ABN 74 109 332 815
                </p>
              </div>
            </div>

            <div className="border-t border-outline pt-4 flex flex-col gap-3">
              <div className="flex items-center gap-2.5 text-[14px] leading-[20px] text-on-surface">
                <span className="material-symbols-outlined text-[18px] text-on-surface-tertiary" aria-hidden="true">
                  mail
                </span>
                <span>claire@southerncrossroasters.com.au</span>
              </div>
              <div className="flex items-center gap-2.5 text-[14px] leading-[20px] text-on-surface">
                <span className="material-symbols-outlined text-[18px] text-on-surface-tertiary" aria-hidden="true">
                  call
                </span>
                <span className="tabular-nums">+61 3 9018 4420</span>
              </div>
              <div className="flex items-center gap-2.5 text-[14px] leading-[20px] text-on-surface">
                <span className="material-symbols-outlined text-[18px] text-on-surface-tertiary" aria-hidden="true">
                  location_on
                </span>
                <span>118 Cremorne St, Cremorne VIC 3121</span>
              </div>
            </div>

            <div className="border-t border-outline pt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">Lifetime value</p>
                <p className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface tabular-nums">
                  $48,620.00
                </p>
              </div>
              <div>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">Outstanding</p>
                <p className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface tabular-nums">
                  $4,840.00
                </p>
              </div>
            </div>
          </section>

          {/* Account Health Score */}
          <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-4">
            <header className="flex items-center justify-between">
              <h2 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                Account health score
              </h2>
              <span
                role="status"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-soft text-on-accent-soft tabular-nums"
              >
                <span className="font-label text-[12px] leading-[16px] font-medium">94 / 100</span>
              </span>
            </header>
            <div className="w-full h-2.5 bg-surface-muted rounded-full overflow-hidden">
              <div className="h-full bg-accent rounded-full" style={{ width: "94%" }} />
            </div>
            <ul className="flex flex-col gap-2 text-[12px] leading-[16px] text-on-surface-secondary">
              <li className="flex items-center justify-between">
                <span>On-time payments</span>
                <span className="font-medium text-on-surface tabular-nums">100% (8/8)</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Avg. collection time</span>
                <span className="font-medium text-on-surface tabular-nums">6 days</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Last interaction</span>
                <span className="font-medium text-on-surface">2 days ago</span>
              </li>
            </ul>
          </section>
        </aside>

        {/* Right Column: Tabs + Timeline & Connected Records */}
        <section className="lg:col-span-8 bg-surface border border-outline rounded-md p-6 flex flex-col gap-6">
          <div>
            <div role="tablist" aria-label="Customer sections" className="flex items-center gap-6 border-b border-outline">
              {tabs.map((tab) => {
                const selected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.key)}
                    className={`pb-3 border-b-2 font-label text-[14px] leading-[20px] font-medium transition-colors duration-150 ${
                      selected
                        ? "border-primary text-primary"
                        : "border-transparent text-on-surface-secondary hover:text-on-surface"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Panel: Overview */}
            {activeTab === "overview" && (
              <div role="tabpanel" className="pt-6 flex flex-col gap-6">
                {/* Linked Deals & Invoices Snapshot */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-outline rounded-md p-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                        Active deal
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-[12px] leading-[16px] font-medium">
                        Proposal
                      </span>
                    </div>
                    <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Wholesale Portal Retainer
                    </p>
                    <p className="text-[14px] leading-[20px] text-on-surface-secondary tabular-nums">
                      $24,000.00 · Close 20 Dec 2026
                    </p>
                  </div>

                  <div className="border border-outline rounded-md p-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                        Latest invoice
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-[12px] leading-[16px] font-medium">
                        Sent
                      </span>
                    </div>
                    <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                      INV-2048
                    </p>
                    <p className="text-[14px] leading-[20px] text-on-surface-secondary tabular-nums">
                      $4,840.00 · Due 16 Dec 2026
                    </p>
                  </div>
                </div>

                {/* Interaction Timeline */}
                <div className="flex flex-col gap-4">
                  <h3 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                    Interaction timeline
                  </h3>
                  <ol className="flex flex-col gap-4 border-l border-outline ml-2.5 pl-5">
                    <li className="relative">
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-primary absolute -left-[26px] top-1.5 ring-4 ring-surface"
                        aria-hidden="true"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                          Invoice INV-2048 sent to claire@southerncrossroasters.com.au
                        </p>
                        <span className="text-[12px] leading-[16px] text-on-surface-tertiary shrink-0">
                          02 Dec 2026
                        </span>
                      </div>
                      <p className="text-[14px] leading-[20px] text-on-surface-secondary mt-1">
                        Monthly design &amp; support retainer ($4,400.00 + $440.00 GST).
                      </p>
                    </li>

                    <li className="relative">
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-accent absolute -left-[26px] top-1.5 ring-4 ring-surface"
                        aria-hidden="true"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                          Payment received for INV-2045
                        </p>
                        <span className="text-[12px] leading-[16px] text-on-surface-tertiary shrink-0">
                          26 Nov 2026
                        </span>
                      </div>
                      <p className="text-[14px] leading-[20px] text-on-surface-secondary mt-1">
                        $5,500.00 settled via Stripe EFT · 2 days ahead of due date.
                      </p>
                    </li>

                    <li className="relative">
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-neutral-500 absolute -left-[26px] top-1.5 ring-4 ring-surface"
                        aria-hidden="true"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                          Discovery call logged by Sophie Bennett
                        </p>
                        <span className="text-[12px] leading-[16px] text-on-surface-tertiary shrink-0">
                          19 Nov 2026
                        </span>
                      </div>
                      <p className="text-[14px] leading-[20px] text-on-surface-secondary mt-1">
                        Discussed Q1 wholesale ordering portal scope and 2027 rollout timeline.
                      </p>
                    </li>
                  </ol>
                </div>
              </div>
            )}

            {activeTab !== "overview" && (
              <div role="tabpanel" className="pt-6 text-[14px] leading-[20px] text-on-surface-secondary">
                Showing {tabs.find((t) => t.key === activeTab)?.label} for Southern Cross Coffee Roasters.
              </div>
            )}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
