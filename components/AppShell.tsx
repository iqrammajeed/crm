"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface NavItem {
  href: string;
  label: string;
  icon: string;
  matchPrefixes?: string[];
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: "dashboard", matchPrefixes: ["/"] },
  { href: "/customers", label: "Clients", icon: "group", matchPrefixes: ["/customers"] },
  { href: "/deals", label: "Deals", icon: "view_kanban", matchPrefixes: ["/deals"] },
  { href: "/activity", label: "Activity", icon: "edit_note", matchPrefixes: ["/activity"] },
  { href: "/invoices", label: "Invoices", icon: "receipt_long", matchPrefixes: ["/invoices"] },
  { href: "/quotes", label: "Quotes", icon: "request_quote", matchPrefixes: ["/quotes"] },
  { href: "/reports", label: "Reports", icon: "bar_chart", matchPrefixes: ["/reports"] },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (item: NavItem) => {
    if (item.href === "/") {
      return pathname === "/";
    }
    return item.matchPrefixes?.some((prefix) => pathname.startsWith(prefix)) ?? pathname === item.href;
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left Sidebar (72px collapsed icons + labels) */}
      <aside className="w-[72px] shrink-0 bg-surface border-r border-outline min-h-screen flex flex-col items-center justify-between py-4">
        <div className="flex flex-col items-center gap-6 w-full">
          {/* Brand Mark */}
          <Link
            href="/"
            aria-label="Ledgerly Home"
            className="w-10 h-10 rounded-md bg-primary text-on-primary flex items-center justify-center"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 4v16h10" />
              <path d="M12 4v11h5" />
            </svg>
          </Link>

          <nav aria-label="Main navigation" className="flex flex-col items-center gap-1.5 w-full px-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`w-full py-2 rounded-md flex flex-col items-center gap-1 transition-colors duration-150 ${
                    active
                      ? "bg-primary-soft text-on-primary-soft"
                      : "text-on-surface-secondary hover:bg-surface-subtle hover:text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="font-label text-[12px] leading-[16px] font-medium tracking-[0.1px]">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="w-full px-1.5">
          <Link
            href="/settings"
            aria-current={pathname.startsWith("/settings") ? "page" : undefined}
            className={`w-full py-2 rounded-md flex flex-col items-center gap-1 transition-colors duration-150 ${
              pathname.startsWith("/settings")
                ? "bg-primary-soft text-on-primary-soft"
                : "text-on-surface-secondary hover:bg-surface-subtle hover:text-on-surface"
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              settings
            </span>
            <span className="font-label text-[12px] leading-[16px] font-medium tracking-[0.1px]">
              Settings
            </span>
          </Link>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="h-16 bg-surface border-b border-outline px-6 flex items-center justify-between gap-4 shrink-0">
          <label className="relative flex items-center w-80">
            <span
              className="material-symbols-outlined text-[18px] text-on-surface-tertiary absolute left-3 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              placeholder="Search customers, deals, invoices..."
              aria-label="Global search"
              className="w-full pl-9 pr-3 py-2 rounded-md bg-surface-subtle border border-outline text-[14px] leading-[20px] text-on-surface placeholder:text-on-surface-tertiary focus:bg-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-150"
            />
          </label>

          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-on-surface-secondary hover:bg-surface-muted hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  notifications
                </span>
              </button>
              <span
                role="status"
                aria-label="Unread notifications"
                className="absolute top-2 right-2 inline-block w-2 h-2 rounded-full bg-danger"
              />
            </div>

            <div className="h-6 w-px bg-outline" aria-hidden="true" />

            <div className="flex items-center gap-2.5">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrBOxVcbG9GXcpYH3XzLc6qfSm7ea8aFrZUhIYz2GeerSZwjcaumKAmiEruli2T8MQzIMboKDAhqwLjmwDVHHbQQRTQUPZwG-ae_bQ0d8cd_uNB8-3nBni-3HVET6iha49o9DCwxsmO79_VSjFus5ilpdy-NmHQ0CfdAPkY8Fz4GbCdS3-UUo_yaLzty0i39lIJetiseVY3P-OauepR271eTpUgYC6HboywkDQa8cSF-WOYng_-f"
                alt="Sophie Bennett"
                className="w-8 h-8 rounded-full object-cover border border-outline"
              />
              <div className="hidden sm:flex flex-col">
                <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface">
                  Sophie Bennett
                </span>
                <span className="text-[12px] leading-[16px] text-on-surface-tertiary">
                  Harbourside Studio
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        {children}
      </div>
    </div>
  );
}
