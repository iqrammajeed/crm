"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";

export default function SettingsPage() {
  const [tradingName, setTradingName] = useState("Harbourside Studio Pty Ltd");
  const [abn, setAbn] = useState("48 612 904 318");
  const [accentColor, setAccentColor] = useState("#1F6FEB");
  const [invoicePrefix, setInvoicePrefix] = useState("INV-");

  return (
    <AppShell>
      <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1368px] w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface">
              Settings
            </h1>
            <p className="text-[14px] leading-[20px] text-on-surface-secondary">
              Manage brand identity, Australian GST defaults, payment providers, and team roles
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft transition-colors duration-150"
          >
            <span className="font-label text-[14px] leading-[20px] font-medium">
              Save changes
            </span>
          </button>
        </div>

        {/* Brand Settings */}
        <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-5">
          <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
            Brand &amp; business profile
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                Trading name
              </span>
              <input
                type="text"
                value={tradingName}
                onChange={(e) => setTradingName(e.target.value)}
                className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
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
                className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                Brand accent colour
              </span>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-md bg-primary border border-outline shrink-0" />
                <input
                  type="text"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="w-full px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                />
              </div>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                Invoice prefix
              </span>
              <input
                type="text"
                value={invoicePrefix}
                onChange={(e) => setInvoicePrefix(e.target.value)}
                className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
              />
            </label>
          </div>
        </section>

        {/* Tax & Currency */}
        <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-5">
          <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
            Tax rates &amp; currency
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                Default currency
              </span>
              <select className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary">
                <option>AUD — Australian Dollar ($)</option>
                <option>NZD — New Zealand Dollar ($)</option>
                <option>USD — US Dollar ($)</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                Default tax rate
              </span>
              <select className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary">
                <option>GST (10%)</option>
                <option>GST Free (0%)</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] leading-[20px] font-medium text-on-surface">
                Default payment terms
              </span>
              <select className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary">
                <option>Net 14 days</option>
                <option>Net 7 days</option>
                <option>Net 30 days</option>
              </select>
            </label>
          </div>
        </section>

        {/* Payment Provider Connection */}
        <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-4">
          <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
            Payment providers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-outline rounded-md p-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                  Stripe Australia
                </p>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                  Cards, Apple Pay &amp; BECs Direct Debit
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-accent-soft text-on-accent-soft font-label text-[12px] leading-[16px] font-medium">
                Connected
              </span>
            </div>

            <div className="border border-outline rounded-md p-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                  BPAY Biller
                </p>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                  Include BPAY reference on tax invoices
                </p>
              </div>
              <button
                type="button"
                className="px-3 py-1.5 rounded-md bg-surface border border-outline-strong font-label text-[12px] leading-[16px] font-medium text-on-surface hover:bg-surface-subtle"
              >
                Connect
              </button>
            </div>
          </div>
        </section>

        {/* Team Members & Roles */}
        <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                Team members
              </h2>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                3 active seats
              </p>
            </div>
            <button
              type="button"
              className="px-3 py-1.5 rounded-md bg-surface border border-outline-strong font-label text-[12px] leading-[16px] font-medium text-on-surface hover:bg-surface-subtle"
            >
              + Invite member
            </button>
          </div>

          <div className="border border-outline rounded-md overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-subtle border-b border-outline">
                <tr className="h-10">
                  <th className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                    Member
                  </th>
                  <th className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                    Email
                  </th>
                  <th className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                    Role
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                <tr className="h-10">
                  <td className="px-4 py-2.5 flex items-center gap-2.5">
                    <img
                      src="https://lh3.googleusercontent.com/aida/ALJJyrBOxVcbG9GXcpYH3XzLc6qfSm7ea8aFrZUhIYz2GeerSZwjcaumKAmiEruli2T8MQzIMboKDAhqwLjmwDVHHbQQRTQUPZwG-ae_bQ0d8cd_uNB8-3nBni-3HVET6iha49o9DCwxsmO79_VSjFus5ilpdy-NmHQ0CfdAPkY8Fz4GbCdS3-UUo_yaLzty0i39lIJetiseVY3P-OauepR271eTpUgYC6HboywkDQa8cSF-WOYng_-f"
                      alt="Sophie Bennett"
                      className="w-6 h-6 rounded-full object-cover border border-outline"
                    />
                    <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Sophie Bennett
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-[14px] leading-[20px] text-on-surface-secondary">
                    sophie@harboursidestudio.com.au
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-[12px] leading-[16px] font-medium">
                      Owner
                    </span>
                  </td>
                </tr>
                <tr className="h-10">
                  <td className="px-4 py-2.5 flex items-center gap-2.5">
                    <img
                      src="https://lh3.googleusercontent.com/aida/ALJJyrCkLQBTqpLYzybgaw-ZN6ndl_0BYFoVKfdBVv8mLBf_Jp-32a69XOWub7QlhWG5CDrixGyacn1PPN3LBzt-Uv8eDz9FBAsrrRqcWWaZ6-_1P-dlZQwFxZwqz8KVNGpXdAHTIta-1vqdkVp1akJWokmhZ3XefuNhyZ7lcXr9y4RqgvAttA-r6XxyccSgO3Utf53WYe1StTCPd0AwsEwvIUtFbGkaHq64FWbe3tQEJtYU9rQobtC9HNY4"
                      alt="Hannah Reid"
                      className="w-6 h-6 rounded-full object-cover border border-outline"
                    />
                    <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Hannah Reid
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-[14px] leading-[20px] text-on-surface-secondary">
                    hannah@harboursidestudio.com.au
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-muted text-on-surface-muted font-label text-[12px] leading-[16px] font-medium">
                      Account Manager
                    </span>
                  </td>
                </tr>
                <tr className="h-10">
                  <td className="px-4 py-2.5 flex items-center gap-2.5">
                    <img
                      src="https://lh3.googleusercontent.com/aida/ALJJyrC_Q8gNJddYS02Crx610Zlk5_TuR_jH34D1_Bc-kFvYB5BEq6HG8LSADKTszn_XiE4ktzesqjn9mlZW7LNtNUUy5naALEerP-Bxd5l4BFcnPEhplEQjrdIhQqEJkX2lmu3U1wb7Pyq_kbGv99wmm8JuASNRpQstDBnjnGnq6NHCKt-B3DkSZltbEoQmS5HjOfWqqjKRWSr8M-c9-6vxPTwFPvQAhY5tApx3IE-02WvxCOmelQUk"
                      alt="Liam O'Connor"
                      className="w-6 h-6 rounded-full object-cover border border-outline"
                    />
                    <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Liam O&apos;Connor
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-[14px] leading-[20px] text-on-surface-secondary">
                    liam@harboursidestudio.com.au
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-muted text-on-surface-muted font-label text-[12px] leading-[16px] font-medium">
                      Finance
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
