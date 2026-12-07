"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";

export default function CreateCustomerPage() {
  const router = useRouter();
  const [companyName, setCompanyName] = useState("");
  const [abn, setAbn] = useState("");
  const [contactName, setContactName] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("VIC");
  const [postcode, setPostcode] = useState("");
  const [status, setStatus] = useState("Active");
  const [owner, setOwner] = useState("Sophie Bennett");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/customers");
  };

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
          <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
            New customer
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/customers"
            className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-surface text-on-surface border border-outline-strong hover:bg-surface-subtle font-label text-[14px] leading-[20px] font-medium transition-colors duration-150"
          >
            Cancel
          </Link>
          <button
            type="submit"
            form="create-customer-form"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-[14px] leading-[20px] font-medium transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              check
            </span>
            <span>Save customer</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-6 max-w-[960px] w-full mx-auto">
        <form id="create-customer-form" onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Company Details */}
          <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-5">
            <div>
              <h1 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                Company details
              </h1>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary mt-0.5">
                Australian business profile and account ownership
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Company name <span className="text-danger">*</span>
                </span>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Southern Cross Coffee Roasters"
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface placeholder:text-on-surface-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Australian Business Number (ABN)
                </span>
                <input
                  type="text"
                  value={abn}
                  onChange={(e) => setAbn(e.target.value)}
                  placeholder="e.g. 74 109 332 815"
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface tabular-nums placeholder:text-on-surface-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Account status
                </span>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                >
                  <option>Active</option>
                  <option>Onboarding</option>
                  <option>At risk</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Account owner
                </span>
                <select
                  value={owner}
                  onChange={(e) => setOwner(e.target.value)}
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                >
                  <option>Sophie Bennett</option>
                  <option>Hannah Reid</option>
                  <option>Liam O&apos;Connor</option>
                </select>
              </label>
            </div>
          </section>

          {/* Primary Contact */}
          <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-5">
            <div>
              <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                Primary contact
              </h2>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary mt-0.5">
                Main person for quotes, invoices, and payment reminders
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Full name <span className="text-danger">*</span>
                </span>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Claire Nguyen"
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface placeholder:text-on-surface-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Role / Title
                </span>
                <input
                  type="text"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  placeholder="e.g. Head of Operations"
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface placeholder:text-on-surface-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Email address <span className="text-danger">*</span>
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. claire@southerncrossroasters.com.au"
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface placeholder:text-on-surface-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Phone number
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +61 3 9018 4420"
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface tabular-nums placeholder:text-on-surface-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>
            </div>
          </section>

          {/* Billing Address & Notes */}
          <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-5">
            <div>
              <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                Billing address &amp; notes
              </h2>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary mt-0.5">
                Appears on tax invoices and quotes
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
              <label className="flex flex-col gap-1.5 sm:col-span-6">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Street address
                </span>
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="e.g. 118 Cremorne St"
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface placeholder:text-on-surface-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-3">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Suburb / City
                </span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Cremorne"
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface placeholder:text-on-surface-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  State
                </span>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                >
                  <option>VIC</option>
                  <option>NSW</option>
                  <option>QLD</option>
                  <option>WA</option>
                  <option>SA</option>
                  <option>TAS</option>
                  <option>ACT</option>
                  <option>NT</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-1">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Postcode
                </span>
                <input
                  type="text"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  placeholder="3121"
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface tabular-nums placeholder:text-on-surface-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-6">
                <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                  Internal notes
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional onboarding or billing notes..."
                  className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface placeholder:text-on-surface-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </label>
            </div>
          </section>
        </form>
      </main>
    </AppShell>
  );
}
