"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";

interface Invoice {
  id: string;
  number: string;
  customer: string;
  issueDate: string;
  dueDate: string;
  isOverdueDate?: boolean;
  amount: string;
  status: "Overdue" | "Sent" | "Partially paid" | "Paid" | "Draft";
}

const INVOICES: Invoice[] = [
  {
    id: "inv-2041",
    number: "INV-2041",
    customer: "Bayside Architecture",
    issueDate: "04 Nov 2026",
    dueDate: "18 Nov 2026",
    isOverdueDate: true,
    amount: "$6,380.00",
    status: "Overdue",
  },
  {
    id: "inv-2040",
    number: "INV-2040",
    customer: "Yarra Valley Botanics",
    issueDate: "01 Nov 2026",
    dueDate: "15 Nov 2026",
    isOverdueDate: true,
    amount: "$3,520.00",
    status: "Overdue",
  },
  {
    id: "inv-2048",
    number: "INV-2048",
    customer: "Southern Cross Coffee Roasters",
    issueDate: "02 Dec 2026",
    dueDate: "16 Dec 2026",
    amount: "$4,840.00",
    status: "Sent",
  },
  {
    id: "inv-2047",
    number: "INV-2047",
    customer: "Harbourview Logistics Pty Ltd",
    issueDate: "28 Nov 2026",
    dueDate: "12 Dec 2026",
    amount: "$14,300.00",
    status: "Partially paid",
  },
  {
    id: "inv-2046",
    number: "INV-2046",
    customer: "Adelaide Solar Works",
    issueDate: "20 Nov 2026",
    dueDate: "04 Dec 2026",
    amount: "$9,680.00",
    status: "Paid",
  },
  {
    id: "inv-2049",
    number: "INV-2049",
    customer: "Fremantle Marine Supply",
    issueDate: "06 Dec 2026",
    dueDate: "20 Dec 2026",
    amount: "$2,750.00",
    status: "Draft",
  },
];

function InvoiceStatusBadge({ status }: { status: Invoice["status"] }) {
  if (status === "Overdue") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-danger-soft text-on-danger-soft"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-danger" aria-hidden="true" />
        <span className="font-label text-[12px] leading-[16px] font-medium">Overdue</span>
      </span>
    );
  }
  if (status === "Sent") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
        <span className="font-label text-[12px] leading-[16px] font-medium">Sent</span>
      </span>
    );
  }
  if (status === "Partially paid") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-warning" aria-hidden="true" />
        <span className="font-label text-[12px] leading-[16px] font-medium">Partially paid</span>
      </span>
    );
  }
  if (status === "Paid") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-soft text-on-accent-soft"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
        <span className="font-label text-[12px] leading-[16px] font-medium">Paid</span>
      </span>
    );
  }
  return (
    <span
      role="status"
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-muted text-on-surface-muted"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-neutral-500" aria-hidden="true" />
      <span className="font-label text-[12px] leading-[16px] font-medium">Draft</span>
    </span>
  );
}

export default function InvoicesPage() {
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [selectedIds, setSelectedIds] = useState<string[]>(["inv-2041", "inv-2040"]);

  const filtered = INVOICES.filter(
    (inv) => statusFilter === "All statuses" || inv.status === statusFilter
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((i) => i.id));
    }
  };

  return (
    <AppShell>
      <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1368px] w-full mx-auto">
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface">
              Invoices
            </h1>
            <p className="text-[14px] leading-[20px] text-on-surface-secondary">
              Manage tax invoices, reminders, and GST-compliant receipts
            </p>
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
                Create invoice
              </span>
            </Link>
          </div>
        </div>

        {/* Summary Strip */}
        <section aria-label="Invoice summary" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface border border-outline rounded-md p-5 flex items-center justify-between">
            <div>
              <p className="font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                Total outstanding
              </p>
              <p className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface tabular-nums mt-1">
                $21,890.00
              </p>
            </div>
            <span className="w-10 h-10 rounded-md bg-primary-soft text-on-primary-soft flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                account_balance_wallet
              </span>
            </span>
          </div>

          <div className="bg-surface border border-outline rounded-md p-5 flex items-center justify-between">
            <div>
              <p className="font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                Overdue count
              </p>
              <p className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface tabular-nums mt-1">
                2 <span className="text-[14px] font-normal text-on-danger-soft">($9,900.00)</span>
              </p>
            </div>
            <span className="w-10 h-10 rounded-md bg-danger-soft text-on-danger-soft flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                error_outline
              </span>
            </span>
          </div>

          <div className="bg-surface border border-outline rounded-md p-5 flex items-center justify-between">
            <div>
              <p className="font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                Draft count
              </p>
              <p className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface tabular-nums mt-1">
                1 <span className="text-[14px] font-normal text-on-surface-tertiary">($2,750.00)</span>
              </p>
            </div>
            <span className="w-10 h-10 rounded-md bg-surface-muted text-on-surface-muted flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                draft
              </span>
            </span>
          </div>
        </section>

        {/* Bulk Actions & Filters */}
        <section className="bg-surface border border-outline rounded-md p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-label text-[12px] leading-[16px] font-medium text-on-primary-soft bg-primary-soft px-2.5 py-1 rounded-full tabular-nums">
              {selectedIds.length} selected
            </span>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface border border-outline-strong text-[12px] leading-[16px] font-label font-medium text-on-surface hover:bg-surface-subtle"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                send
              </span>
              <span>Send reminder</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface border border-outline-strong text-[12px] leading-[16px] font-label font-medium text-on-surface hover:bg-surface-subtle"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                download
              </span>
              <span>Download PDFs</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
            >
              <option>All statuses</option>
              <option>Draft</option>
              <option>Sent</option>
              <option>Partially paid</option>
              <option>Paid</option>
              <option>Overdue</option>
            </select>
          </div>
        </section>

        {/* Invoices Table */}
        <div className="bg-surface border border-outline rounded-md overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-subtle border-b border-outline">
              <tr className="h-10">
                <th scope="col" className="w-10 px-4 py-2">
                  <input
                    type="checkbox"
                    checked={filtered.length > 0 && selectedIds.length === filtered.length}
                    onChange={toggleAll}
                    aria-label="Select all invoices"
                    className="rounded-sm border-outline-strong text-primary focus:ring-primary"
                  />
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  Invoice #
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  Customer
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  Issue date
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  Due date
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary text-right">
                  Amount (AUD)
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {filtered.map((inv) => {
                const isSelected = selectedIds.includes(inv.id);
                return (
                  <tr
                    key={inv.id}
                    aria-selected={isSelected}
                    className={`h-10 hover:bg-surface-subtle transition-colors duration-150 ${
                      isSelected ? "bg-primary-soft/40" : ""
                    }`}
                  >
                    <td className="w-10 px-4 py-2.5">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(inv.id)}
                        aria-label={`Select ${inv.number}`}
                        className="rounded-sm border-outline-strong text-primary focus:ring-primary"
                      />
                    </td>
                    <td
                      className={`px-4 py-2.5 font-title text-[14px] leading-[20px] font-semibold tabular-nums ${
                        isSelected ? "text-on-primary-soft" : "text-primary"
                      }`}
                    >
                      <Link href="/invoices/new" className="hover:underline">
                        {inv.number}
                      </Link>
                    </td>
                    <td className="px-4 py-2.5 text-[14px] leading-[20px] text-on-surface">
                      {inv.customer}
                    </td>
                    <td className="px-4 py-2.5 text-[14px] leading-[20px] text-on-surface-secondary tabular-nums">
                      {inv.issueDate}
                    </td>
                    <td
                      className={`px-4 py-2.5 text-[14px] leading-[20px] tabular-nums ${
                        inv.isOverdueDate ? "text-on-danger-soft" : "text-on-surface-secondary"
                      }`}
                    >
                      {inv.dueDate}
                    </td>
                    <td className="px-4 py-2.5 text-right font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                      {inv.amount}
                    </td>
                    <td className="px-4 py-2.5">
                      <InvoiceStatusBadge status={inv.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </AppShell>
  );
}
