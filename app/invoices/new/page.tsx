"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";

export default function InvoiceDetailCreatePage() {
  const [customer, setCustomer] = useState("Southern Cross Coffee Roasters (Claire Nguyen)");
  const [issueDate, setIssueDate] = useState("02 Dec 2026");
  const [dueDate, setDueDate] = useState("16 Dec 2026");

  const customerName = customer.split(" (")[0];
  const contactName = customer.match(/\(([^)]+)\)/)?.[1] ?? "Claire Nguyen";

  return (
    <AppShell>
      {/* Contextual Detail Header */}
      <header className="h-16 bg-surface border-b border-outline px-6 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <Link
            href="/invoices"
            aria-label="Back to invoices"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-on-surface-secondary hover:bg-surface-muted hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <div className="flex items-center gap-2.5">
            <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
              INV-2048
            </span>
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span className="font-label text-[12px] leading-[16px] font-medium">Sent</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] font-label font-medium text-on-surface hover:bg-surface-subtle"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              link
            </span>
            <span>Share payment link</span>
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] font-label font-medium text-on-surface hover:bg-surface-subtle"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              picture_as_pdf
            </span>
            <span>PDF preview</span>
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft"
          >
            <span className="font-label text-[14px] leading-[20px] font-medium">
              Record payment
            </span>
          </button>
        </div>
      </header>

      {/* Two-Column Layout: Editor Left + Live Preview Right */}
      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1368px] w-full mx-auto items-start">
        {/* Left 7 Cols: Invoice Editor + Payment History */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h1 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                Invoice details
              </h1>
              <span className="text-[12px] leading-[16px] text-on-surface-tertiary">
                Currency: AUD ($) · GST 10%
              </span>
            </div>

            {/* Customer Selector with inline New Customer */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="customer-select"
                    className="font-label text-[14px] leading-[20px] font-medium text-on-surface"
                  >
                    Customer
                  </label>
                  <button
                    type="button"
                    className="font-label text-[12px] leading-[16px] font-medium text-primary hover:underline"
                  >
                    + New customer
                  </button>
                </div>
                <select
                  id="customer-select"
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  className="w-full px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                >
                  <option>Southern Cross Coffee Roasters (Claire Nguyen)</option>
                  <option>Harbourview Logistics Pty Ltd (Liam Gallagher)</option>
                  <option>Bayside Architecture (Priya Sharma)</option>
                  <option>Adelaide Solar Works (Tessa Reid)</option>
                </select>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Issue date
                </span>
                <input
                  type="text"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Due date
                </span>
                <input
                  type="text"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>
            </div>

            {/* Editable Line Items */}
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
                        Monthly UX &amp; Product Retainer
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface text-right tabular-nums">
                        1
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface text-right tabular-nums">
                        $3,200.00
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface-secondary text-right tabular-nums">
                        GST 10%
                      </td>
                      <td className="px-3 py-2 font-title text-[14px] leading-[20px] font-semibold text-on-surface text-right tabular-nums">
                        $3,520.00
                      </td>
                    </tr>
                    <tr className="h-10">
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface">
                        Wholesale Portal QA &amp; Staging
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface text-right tabular-nums">
                        8
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface text-right tabular-nums">
                        $150.00
                      </td>
                      <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface-secondary text-right tabular-nums">
                        GST 10%
                      </td>
                      <td className="px-3 py-2 font-title text-[14px] leading-[20px] font-semibold text-on-surface text-right tabular-nums">
                        $1,320.00
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col items-end gap-1.5 pt-2">
                <div className="flex items-center justify-between w-56 text-[14px] leading-[20px] text-on-surface-secondary">
                  <span>Subtotal</span>
                  <span className="tabular-nums">$4,400.00</span>
                </div>
                <div className="flex items-center justify-between w-56 text-[14px] leading-[20px] text-on-surface-secondary">
                  <span>GST (10%)</span>
                  <span className="tabular-nums">$440.00</span>
                </div>
                <div className="flex items-center justify-between w-56 pt-2 border-t border-outline font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  <span>Total (AUD)</span>
                  <span className="tabular-nums">$4,840.00</span>
                </div>
              </div>
            </div>
          </section>

          {/* Payment History */}
          <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-3">
            <h2 className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
              Payment history
            </h2>
            <div className="flex items-center justify-between py-2 border-b border-outline text-[14px] leading-[20px]">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  send
                </span>
                <span className="text-on-surface">
                  Invoice emailed to claire@southerncrossroasters.com.au
                </span>
              </div>
              <span className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                02 Dec 2026
              </span>
            </div>
            <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
              No payments recorded yet · Online card &amp; EFT link active
            </p>
          </section>
        </div>

        {/* Right 5 Cols: Live Invoice Preview Panel */}
        <aside
          aria-label="Live invoice preview"
          className="lg:col-span-5 bg-surface border border-outline rounded-md p-6 shadow-sm flex flex-col gap-6"
        >
          <div className="flex items-start justify-between pb-4 border-b border-outline">
            <div>
              <p className="font-label text-[12px] leading-[16px] font-medium text-primary">
                TAX INVOICE
              </p>
              <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface mt-1">
                Harbourside Studio Pty Ltd
              </h2>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                ABN 48 612 904 318 · Sydney NSW 2000
              </p>
            </div>
            <div className="text-right">
              <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                INV-2048
              </p>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                Issued {issueDate}
              </p>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                Due {dueDate}
              </p>
            </div>
          </div>

          <div className="flex justify-between gap-4">
            <div>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary">Billed to</p>
              <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface mt-0.5">
                {customerName}
              </p>
              <p className="text-[12px] leading-[16px] text-on-surface-secondary">
                Attn: {contactName}
              </p>
              <p className="text-[12px] leading-[16px] text-on-surface-secondary">
                118 Cremorne St, Cremorne VIC 3121
              </p>
            </div>
          </div>

          <div className="border-t border-b border-outline py-3 flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-[12px] leading-[16px] text-on-surface-tertiary">
              <span>Item</span>
              <span>Amount</span>
            </div>
            <div className="flex items-start justify-between gap-2 text-[14px] leading-[20px]">
              <div>
                <p className="text-on-surface font-medium">Monthly UX &amp; Product Retainer</p>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                  1 × $3,200.00 + GST
                </p>
              </div>
              <span className="text-on-surface tabular-nums">$3,520.00</span>
            </div>
            <div className="flex items-start justify-between gap-2 text-[14px] leading-[20px]">
              <div>
                <p className="text-on-surface font-medium">Wholesale Portal QA &amp; Staging</p>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary tabular-nums">
                  8 × $150.00 + GST
                </p>
              </div>
              <span className="text-on-surface tabular-nums">$1,320.00</span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-[14px] leading-[20px] text-on-surface-secondary">
              <span>Subtotal (excl. GST)</span>
              <span className="tabular-nums">$4,400.00</span>
            </div>
            <div className="flex justify-between text-[14px] leading-[20px] text-on-surface-secondary">
              <span>GST (10%)</span>
              <span className="tabular-nums">$440.00</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-outline font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
              <span>Balance due (AUD)</span>
              <span className="tabular-nums">$4,840.00</span>
            </div>
          </div>

          <div className="bg-surface-subtle border border-outline rounded-md p-3 text-[12px] leading-[16px] text-on-surface-secondary flex items-center justify-between gap-2">
            <span>Pay online via card or BPAY</span>
            <span className="font-label text-[12px] leading-[16px] font-medium text-on-primary-soft">
              pay.ledgerly.au/inv-2048
            </span>
          </div>
        </aside>
      </main>
    </AppShell>
  );
}
