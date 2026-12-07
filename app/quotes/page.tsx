"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";

export default function QuotesPage() {
  const [customer, setCustomer] = useState("Adelaide Solar Works (Tessa Reid)");
  const [quoteDate, setQuoteDate] = useState("01 Dec 2026");
  const [validUntil, setValidUntil] = useState("31 Dec 2026");

  const customerName = customer.split(" (")[0];

  return (
    <AppShell>
      {/* Contextual Detail Header */}
      <header className="h-16 bg-surface border-b border-outline px-6 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
              QT-1084
            </span>
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-soft text-on-accent-soft"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-label text-[12px] leading-[16px] font-medium">Accepted</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/invoices/new"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              receipt_long
            </span>
            <span className="font-label text-[14px] leading-[20px] font-medium">
              Convert to invoice
            </span>
          </Link>
        </div>
      </header>

      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1368px] w-full mx-auto items-start">
        {/* Left 7 Cols: Quote Builder */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h1 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                Quote builder
              </h1>
              <span className="text-[12px] leading-[16px] text-on-surface-tertiary">
                Linked deal: CRM Migration ($32,000)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Customer
                </span>
                <select
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  className="w-full px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                >
                  <option>Adelaide Solar Works (Tessa Reid)</option>
                  <option>Harbourview Logistics Pty Ltd</option>
                  <option>Southern Cross Coffee Roasters</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Quote date
                </span>
                <input
                  type="text"
                  value={quoteDate}
                  onChange={(e) => setQuoteDate(e.target.value)}
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Valid until
                </span>
                <input
                  type="text"
                  value={validUntil}
                  onChange={(e) => setValidUntil(e.target.value)}
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>
            </div>

            <div className="flex flex-col gap-3 pt-2 border-t border-outline">
              <div className="flex items-center justify-between">
                <h2 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                  Line items
                </h2>
                <button
                  type="button"
                  className="font-label text-[12px] leading-[16px] font-medium text-primary hover:underline"
                >
                  + Add line item
                </button>
              </div>

              <div className="border border-outline rounded-md overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-surface-subtle border-b border-outline">
                    <tr className="h-10">
                      <th className="px-3 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                        Description
                      </th>
                      <th className="px-3 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary w-16 text-right">
                        Qty
                      </th>
                      <th className="px-3 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary w-24 text-right">
                        Rate
                      </th>
                      <th className="px-3 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary w-20 text-right">
                        Tax
                      </th>
                      <th className="px-3 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary w-28 text-right">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline">
                    <tr className="h-10">
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface">
                        CRM Data Migration &amp; Schema Setup
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface text-right tabular-nums">
                        1
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface text-right tabular-nums">
                        $5,500.00
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface-secondary text-right tabular-nums">
                        GST 10%
                      </td>
                      <td className="px-3 py-2 font-title text-[14px] leading-[20px] font-semibold text-on-surface text-right tabular-nums">
                        $6,050.00
                      </td>
                    </tr>
                    <tr className="h-10">
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface">
                        Staff Onboarding Workshop (Adelaide)
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface text-right tabular-nums">
                        1
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface text-right tabular-nums">
                        $2,500.00
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface-secondary text-right tabular-nums">
                        GST 10%
                      </td>
                      <td className="px-3 py-2 font-title text-[14px] leading-[20px] font-semibold text-on-surface text-right tabular-nums">
                        $2,750.00
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col items-end gap-1.5 pt-2">
                <div className="flex items-center justify-between w-56 text-[14px] leading-[20px] text-on-surface-secondary">
                  <span>Subtotal</span>
                  <span className="tabular-nums">$8,000.00</span>
                </div>
                <div className="flex items-center justify-between w-56 text-[14px] leading-[20px] text-on-surface-secondary">
                  <span>GST (10%)</span>
                  <span className="tabular-nums">$800.00</span>
                </div>
                <div className="flex items-center justify-between w-56 pt-2 border-t border-outline font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  <span>Quote total (AUD)</span>
                  <span className="tabular-nums">$8,800.00</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right 5 Cols: Live Quote Preview */}
        <aside
          aria-label="Live quote preview"
          className="lg:col-span-5 bg-surface border border-outline rounded-md p-6 shadow-sm flex flex-col gap-6"
        >
          <div className="flex items-start justify-between pb-4 border-b border-outline">
            <div>
              <p className="font-label text-[12px] leading-[16px] font-medium text-primary">QUOTE</p>
              <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface mt-1">
                Harbourside Studio Pty Ltd
              </h2>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                ABN 48 612 904 318 · Sydney NSW 2000
              </p>
            </div>
            <div className="text-right">
              <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                QT-1084
              </p>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                Valid until {validUntil}
              </p>
            </div>
          </div>

          <div>
            <p className="text-[12px] leading-[16px] text-on-surface-tertiary">Prepared for</p>
            <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface mt-0.5">
              {customerName}
            </p>
            <p className="text-[12px] leading-[16px] text-on-surface-secondary">
              Attn: Tessa Reid · Adelaide SA 5000
            </p>
          </div>

          <div className="border-t border-b border-outline py-3 flex flex-col gap-2.5">
            <div className="flex items-start justify-between gap-2 text-[14px] leading-[20px]">
              <div>
                <p className="text-on-surface font-medium">CRM Data Migration &amp; Schema Setup</p>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                  1 × $5,500.00 + GST
                </p>
              </div>
              <span className="text-on-surface tabular-nums">$6,050.00</span>
            </div>
            <div className="flex items-start justify-between gap-2 text-[14px] leading-[20px]">
              <div>
                <p className="text-on-surface font-medium">Staff Onboarding Workshop (Adelaide)</p>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                  1 × $2,500.00 + GST
                </p>
              </div>
              <span className="text-on-surface tabular-nums">$2,750.00</span>
            </div>
          </div>

          <div className="flex justify-between font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
            <span>Total (incl. GST)</span>
            <span className="tabular-nums">$8,800.00</span>
          </div>

          <div className="bg-accent-soft border border-outline rounded-md p-3 text-[12px] leading-[16px] text-on-accent-soft flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              check_circle
            </span>
            <span>Accepted by Tessa Reid on 05 Dec 2026 · Ready to convert</span>
          </div>
        </aside>
      </main>
    </AppShell>
  );
}
