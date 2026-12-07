"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";

interface Customer {
  id: string;
  company: string;
  location: string;
  state: string;
  contactName: string;
  contactEmail: string;
  contactAvatar: string;
  ownerName: string;
  ownerAvatar: string;
  openDeals: string;
  lifetimeValue: string;
  status: "Active" | "At risk" | "Onboarding";
}

const CUSTOMERS: Customer[] = [
  {
    id: "southern-cross",
    company: "Southern Cross Coffee Roasters",
    location: "Melbourne, VIC",
    state: "VIC",
    contactName: "Claire Nguyen",
    contactEmail: "claire@southerncrossroasters.com.au",
    contactAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrBxtic8PtwZDJrF15QYt0qkPvQ0Kd_Imb8jVQM59g_VmfFai6GEJqJ0hG3Q2XgGWXFiO78gWDkJxmwHJaStPmvjA_C_KpB9feRHvznR-WcJynhGu3sNV2vawm3FJQrS1NgJ0ruGF1FnIML7bf6L-65xGk_2qGFaBxysue5a37uP3kkKpeqt3qwLVkydVIAX__MpdxTcNIj1Vd-1K0CpFJu0HWiJlyUFqqJad93Fs3GaSTNmEAY9pLn4",
    ownerName: "Sophie B.",
    ownerAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrBOxVcbG9GXcpYH3XzLc6qfSm7ea8aFrZUhIYz2GeerSZwjcaumKAmiEruli2T8MQzIMboKDAhqwLjmwDVHHbQQRTQUPZwG-ae_bQ0d8cd_uNB8-3nBni-3HVET6iha49o9DCwxsmO79_VSjFus5ilpdy-NmHQ0CfdAPkY8Fz4GbCdS3-UUo_yaLzty0i39lIJetiseVY3P-OauepR271eTpUgYC6HboywkDQa8cSF-WOYng_-f",
    openDeals: "$24,000.00",
    lifetimeValue: "$48,620.00",
    status: "Active",
  },
  {
    id: "harbourview",
    company: "Harbourview Logistics Pty Ltd",
    location: "Sydney, NSW",
    state: "NSW",
    contactName: "Liam Gallagher",
    contactEmail: "liam@harbourviewlogistics.com.au",
    contactAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrC_Q8gNJddYS02Crx610Zlk5_TuR_jH34D1_Bc-kFvYB5BEq6HG8LSADKTszn_XiE4ktzesqjn9mlZW7LNtNUUy5naALEerP-Bxd5l4BFcnPEhplEQjrdIhQqEJkX2lmu3U1wb7Pyq_kbGv99wmm8JuASNRpQstDBnjnGnq6NHCKt-B3DkSZltbEoQmS5HjOfWqqjKRWSr8M-c9-6vxPTwFPvQAhY5tApx3IE-02WvxCOmelQUk",
    ownerName: "Hannah R.",
    ownerAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrCkLQBTqpLYzybgaw-ZN6ndl_0BYFoVKfdBVv8mLBf_Jp-32a69XOWub7QlhWG5CDrixGyacn1PPN3LBzt-Uv8eDz9FBAsrrRqcWWaZ6-_1P-dlZQwFxZwqz8KVNGpXdAHTIta-1vqdkVp1akJWokmhZ3XefuNhyZ7lcXr9y4RqgvAttA-r6XxyccSgO3Utf53WYe1StTCPd0AwsEwvIUtFbGkaHq64FWbe3tQEJtYU9rQobtC9HNY4",
    openDeals: "$42,500.00",
    lifetimeValue: "$84,150.00",
    status: "Active",
  },
  {
    id: "bayside",
    company: "Bayside Architecture",
    location: "Brisbane, QLD",
    state: "QLD",
    contactName: "Priya Sharma",
    contactEmail: "priya@baysidearch.com.au",
    contactAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrDYUjaJrzM7-QvenmDnZBeEOCPvCrYYOullVgr0NMgorsLeLJw5JyVG7n-k4jWQkCGibgtKSDoE6Z96exYE6hKKek6FV3e1GX5nVMF5e1XJ-5S4wzvqZMGFB8sk7ye_8u2WjjI_qaNysYwVH1m8CyTDOIQaB6j5lIyZ-yGshxOr8CNAuAex29obUKSfPT3C1Xf1tdwBVgG5ixvSpXwsg7lsb7I_fEZlSgsBXblcFHKoqh_UIK7lBw",
    ownerName: "Sophie B.",
    ownerAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrBOxVcbG9GXcpYH3XzLc6qfSm7ea8aFrZUhIYz2GeerSZwjcaumKAmiEruli2T8MQzIMboKDAhqwLjmwDVHHbQQRTQUPZwG-ae_bQ0d8cd_uNB8-3nBni-3HVET6iha49o9DCwxsmO79_VSjFus5ilpdy-NmHQ0CfdAPkY8Fz4GbCdS3-UUo_yaLzty0i39lIJetiseVY3P-OauepR271eTpUgYC6HboywkDQa8cSF-WOYng_-f",
    openDeals: "$18,000.00",
    lifetimeValue: "$36,900.00",
    status: "At risk",
  },
  {
    id: "yarra-valley",
    company: "Yarra Valley Botanics",
    location: "Yarra Glen, VIC",
    state: "VIC",
    contactName: "Marcus Chen",
    contactEmail: "marcus@yarrabotanics.com.au",
    contactAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrCZU5WkxtUYKP5nrMm7lxdEQBrHXyGoaXAZM67KSmnB8AFX7SvM6TRCiJTDV-l5mYkJwJYQqiCjWrG6I4GaACvV2lpfIgJRWSqyB1Ps7PfqqlEOiepGHzRSzZj6BUQAqqyFpXLpFJJ4oEW7MQ-WC7mBh1R-01dyamBGBqXKOQVT3BsKG8Ie7KKW8kMQzOk46egVSatIqtIlNtRCXzOl3UMnQD3gGAaPRXPzPCJDs5X1Axet0cHnGDah",
    ownerName: "Hannah R.",
    ownerAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrCkLQBTqpLYzybgaw-ZN6ndl_0BYFoVKfdBVv8mLBf_Jp-32a69XOWub7QlhWG5CDrixGyacn1PPN3LBzt-Uv8eDz9FBAsrrRqcWWaZ6-_1P-dlZQwFxZwqz8KVNGpXdAHTIta-1vqdkVp1akJWokmhZ3XefuNhyZ7lcXr9y4RqgvAttA-r6XxyccSgO3Utf53WYe1StTCPd0AwsEwvIUtFbGkaHq64FWbe3tQEJtYU9rQobtC9HNY4",
    openDeals: "$12,200.00",
    lifetimeValue: "$22,400.00",
    status: "Active",
  },
  {
    id: "fremantle-marine",
    company: "Fremantle Marine Supply",
    location: "Fremantle, WA",
    state: "WA",
    contactName: "Hannah Brooks",
    contactEmail: "accounts@fremantlemarine.com.au",
    contactAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrCkLQBTqpLYzybgaw-ZN6ndl_0BYFoVKfdBVv8mLBf_Jp-32a69XOWub7QlhWG5CDrixGyacn1PPN3LBzt-Uv8eDz9FBAsrrRqcWWaZ6-_1P-dlZQwFxZwqz8KVNGpXdAHTIta-1vqdkVp1akJWokmhZ3XefuNhyZ7lcXr9y4RqgvAttA-r6XxyccSgO3Utf53WYe1StTCPd0AwsEwvIUtFbGkaHq64FWbe3tQEJtYU9rQobtC9HNY4",
    ownerName: "Sophie B.",
    ownerAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrBOxVcbG9GXcpYH3XzLc6qfSm7ea8aFrZUhIYz2GeerSZwjcaumKAmiEruli2T8MQzIMboKDAhqwLjmwDVHHbQQRTQUPZwG-ae_bQ0d8cd_uNB8-3nBni-3HVET6iha49o9DCwxsmO79_VSjFus5ilpdy-NmHQ0CfdAPkY8Fz4GbCdS3-UUo_yaLzty0i39lIJetiseVY3P-OauepR271eTpUgYC6HboywkDQa8cSF-WOYng_-f",
    openDeals: "$19,500.00",
    lifetimeValue: "$19,850.00",
    status: "Onboarding",
  },
  {
    id: "adelaide-solar",
    company: "Adelaide Solar Works",
    location: "Adelaide, SA",
    state: "SA",
    contactName: "Tessa Reid",
    contactEmail: "tessa@adelaidesolar.com.au",
    contactAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrBxtic8PtwZDJrF15QYt0qkPvQ0Kd_Imb8jVQM59g_VmfFai6GEJqJ0hG3Q2XgGWXFiO78gWDkJxmwHJaStPmvjA_C_KpB9feRHvznR-WcJynhGu3sNV2vawm3FJQrS1NgJ0ruGF1FnIML7bf6L-65xGk_2qGFaBxysue5a37uP3kkKpeqt3qwLVkydVIAX__MpdxTcNIj1Vd-1K0CpFJu0HWiJlyUFqqJad93Fs3GaSTNmEAY9pLn4",
    ownerName: "Hannah R.",
    ownerAvatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrCkLQBTqpLYzybgaw-ZN6ndl_0BYFoVKfdBVv8mLBf_Jp-32a69XOWub7QlhWG5CDrixGyacn1PPN3LBzt-Uv8eDz9FBAsrrRqcWWaZ6-_1P-dlZQwFxZwqz8KVNGpXdAHTIta-1vqdkVp1akJWokmhZ3XefuNhyZ7lcXr9y4RqgvAttA-r6XxyccSgO3Utf53WYe1StTCPd0AwsEwvIUtFbGkaHq64FWbe3tQEJtYU9rQobtC9HNY4",
    openDeals: "$32,000.00",
    lifetimeValue: "$54,300.00",
    status: "Active",
  },
];

function StatusBadge({ status }: { status: Customer["status"] }) {
  if (status === "Active") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-soft text-on-accent-soft"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
        <span className="font-label text-[12px] leading-[16px] font-medium">Active</span>
      </span>
    );
  }
  if (status === "At risk") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-danger-soft text-on-danger-soft"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-danger" aria-hidden="true" />
        <span className="font-label text-[12px] leading-[16px] font-medium">At risk</span>
      </span>
    );
  }
  return (
    <span
      role="status"
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
      <span className="font-label text-[12px] leading-[16px] font-medium">Onboarding</span>
    </span>
  );
}

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [stateFilter, setStateFilter] = useState("All states (AU)");

  const filtered = CUSTOMERS.filter((c) => {
    const matchesSearch =
      !search.trim() ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.contactName.toLowerCase().includes(search.toLowerCase()) ||
      c.contactEmail.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All statuses" || c.status === statusFilter;
    const matchesState = stateFilter === "All states (AU)" || c.state === stateFilter;
    return matchesSearch && matchesStatus && matchesState;
  });

  return (
    <AppShell>
      <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1368px] w-full mx-auto">
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface">
              Customers
            </h1>
            <p className="text-[14px] leading-[20px] text-on-surface-secondary">
              6 active business accounts · $266,220.00 combined lifetime value
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-surface text-on-surface border border-outline-strong hover:bg-surface-subtle transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                download
              </span>
              <span className="font-label text-[14px] leading-[20px] font-medium">
                Export CSV
              </span>
            </button>
            <Link
              href="/customers/create"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                person_add
              </span>
              <span className="font-label text-[14px] leading-[20px] font-medium">
                New customer
              </span>
            </Link>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <section className="bg-surface border border-outline rounded-md p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex items-center w-72">
              <span
                className="material-symbols-outlined text-[18px] text-on-surface-tertiary absolute left-3 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by company or contact..."
                aria-label="Filter customers"
                className="w-full pl-9 pr-3 py-1.5 rounded-md bg-surface-subtle border border-outline text-[14px] leading-[20px] text-on-surface placeholder:text-on-surface-tertiary focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
              />
            </label>
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
            >
              <option>All statuses</option>
              <option>Active</option>
              <option>At risk</option>
              <option>Onboarding</option>
            </select>
            <select
              aria-label="Filter by state"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="px-3 py-1.5 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
            >
              <option>All states (AU)</option>
              <option>NSW</option>
              <option>VIC</option>
              <option>QLD</option>
              <option>WA</option>
              <option>SA</option>
            </select>
          </div>

          <div className="flex items-center gap-2 text-[12px] leading-[16px] text-on-surface-tertiary">
            <span>
              Showing {filtered.length} of {CUSTOMERS.length} customers
            </span>
          </div>
        </section>

        {/* Customers Table */}
        <div className="bg-surface border border-outline rounded-md overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-subtle border-b border-outline">
              <tr className="h-10">
                <th scope="col" className="w-10 px-4 py-2">
                  <input
                    type="checkbox"
                    aria-label="Select all customers"
                    className="rounded-sm border-outline-strong text-primary focus:ring-primary"
                  />
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  Company
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  Primary contact
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  Owner
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary text-right">
                  Open deals
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary text-right">
                  Lifetime value
                </th>
                <th scope="col" className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {filtered.map((customer) => (
                <tr key={customer.id} className="h-10 hover:bg-surface-subtle transition-colors duration-150">
                  <td className="w-10 px-4 py-2.5">
                    <input
                      type="checkbox"
                      aria-label={`Select ${customer.company}`}
                      className="rounded-sm border-outline-strong text-primary focus:ring-primary"
                    />
                  </td>
                  <td className="px-4 py-2.5">
                    <Link href={`/customers/${customer.id}`} className="flex items-center gap-3 group">
                      <img
                        src={customer.contactAvatar}
                        alt={customer.contactName}
                        className="w-7 h-7 rounded-full object-cover border border-outline shrink-0"
                      />
                      <div>
                        <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface group-hover:text-primary">
                          {customer.company}
                        </p>
                        <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                          {customer.location}
                        </p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-2.5">
                    <p className="text-[14px] leading-[20px] text-on-surface">
                      {customer.contactName}
                    </p>
                    <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                      {customer.contactEmail}
                    </p>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <img
                        src={customer.ownerAvatar}
                        alt={customer.ownerName}
                        className="w-6 h-6 rounded-full object-cover border border-outline"
                      />
                      <span className="text-[14px] leading-[20px] text-on-surface-secondary">
                        {customer.ownerName}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums text-[14px] leading-[20px] text-on-surface">
                    {customer.openDeals}
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                    {customer.lifetimeValue}
                  </td>
                  <td className="px-4 py-2.5">
                    <StatusBadge status={customer.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </AppShell>
  );
}
