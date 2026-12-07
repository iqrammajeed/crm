import Link from "next/link";
import { AppShell } from "@/components/AppShell";

export default function DashboardPage() {
  return (
    <AppShell>
      <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1368px] w-full mx-auto">
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface">
              Overview
            </h1>
            <p className="text-[14px] leading-[20px] text-on-surface-secondary">
              Sunday, 06 Dec 2026 · All figures in AUD (incl. GST)
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/customers"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-surface text-on-surface border border-outline-strong hover:bg-surface-subtle transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                person_add
              </span>
              <span className="font-label text-[14px] leading-[20px] font-medium">
                Add customer
              </span>
            </Link>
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

        {/* Onboarding Welcome Panel */}
        <section className="bg-surface border border-outline rounded-md p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span
                role="status"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft"
              >
                <span className="font-label text-[12px] leading-[16px] font-medium tracking-[0.1px]">
                  Workspace setup · 3 of 4 complete
                </span>
              </span>
            </div>
            <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
              Welcome to Ledgerly, Sophie
            </h2>
            <p className="text-[14px] leading-[20px] text-on-surface-secondary max-w-prose">
              Your customers, deals, quotes, and GST tax invoices now live in one place. Connect Stripe or BPAY in Settings to accept instant invoice payments.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/settings"
                className="inline-flex items-center gap-1.5 font-label text-[14px] leading-[20px] font-medium text-primary hover:underline"
              >
                <span>Connect payment provider</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <span className="text-on-surface-tertiary" aria-hidden="true">
                ·
              </span>
              <Link
                href="/invoices/new"
                className="inline-flex items-center gap-1.5 font-label text-[14px] leading-[20px] font-medium text-on-surface-secondary hover:text-on-surface"
              >
                <span>Preview invoice template</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-4 flex justify-end">
            <img
              src="/images/welcome-illustration.png"
              alt="Ledgerly workspace illustration"
              className="max-h-36 w-auto object-contain"
            />
          </div>
        </section>

        {/* 4 KPI Cards */}
        <section aria-label="Key metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {/* KPI 1 */}
          <article className="bg-surface border border-outline rounded-md p-5 flex flex-col justify-between gap-3 h-full">
            <header className="flex items-center justify-between gap-2">
              <span className="font-label text-[12px] leading-[16px] font-medium tracking-[0.1px] text-on-surface-secondary">
                Open deals value
              </span>
              <span className="material-symbols-outlined text-[18px] text-on-surface-tertiary" aria-hidden="true">
                handshake
              </span>
            </header>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface tabular-nums">
                $148,200
              </span>
              <span className="font-label text-[12px] leading-[16px] font-medium text-on-accent-soft bg-accent-soft px-2 py-0.5 rounded-full tabular-nums">
                +12.4%
              </span>
            </div>
            <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
              14 active opportunities
            </p>
          </article>

          {/* KPI 2 */}
          <article className="bg-surface border border-outline rounded-md p-5 flex flex-col justify-between gap-3 h-full">
            <header className="flex items-center justify-between gap-2">
              <span className="font-label text-[12px] leading-[16px] font-medium tracking-[0.1px] text-on-surface-secondary">
                Invoices awaiting payment
              </span>
              <span className="material-symbols-outlined text-[18px] text-on-surface-tertiary" aria-hidden="true">
                schedule
              </span>
            </header>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface tabular-nums">
                $21,890
              </span>
              <span className="font-label text-[12px] leading-[16px] font-medium text-on-primary-soft bg-primary-soft px-2 py-0.5 rounded-full tabular-nums">
                4 open
              </span>
            </div>
            <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
              Due within 14 days
            </p>
          </article>

          {/* KPI 3 */}
          <article className="bg-surface border border-outline rounded-md p-5 flex flex-col justify-between gap-3 h-full">
            <header className="flex items-center justify-between gap-2">
              <span className="font-label text-[12px] leading-[16px] font-medium tracking-[0.1px] text-on-surface-secondary">
                Overdue amount
              </span>
              <span className="material-symbols-outlined text-[18px] text-on-danger-soft" aria-hidden="true">
                error_outline
              </span>
            </header>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface tabular-nums">
                $9,900
              </span>
              <span className="font-label text-[12px] leading-[16px] font-medium text-on-danger-soft bg-danger-soft px-2 py-0.5 rounded-full tabular-nums">
                2 overdue
              </span>
            </div>
            <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
              Oldest is 21 days past due
            </p>
          </article>

          {/* KPI 4 */}
          <article className="bg-surface border border-outline rounded-md p-5 flex flex-col justify-between gap-3 h-full">
            <header className="flex items-center justify-between gap-2">
              <span className="font-label text-[12px] leading-[16px] font-medium tracking-[0.1px] text-on-surface-secondary">
                Revenue this month
              </span>
              <span className="material-symbols-outlined text-[18px] text-on-accent-soft" aria-hidden="true">
                payments
              </span>
            </header>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface tabular-nums">
                $42,680
              </span>
              <span className="font-label text-[12px] leading-[16px] font-medium text-on-accent-soft bg-accent-soft px-2 py-0.5 rounded-full tabular-nums">
                +8.2%
              </span>
            </div>
            <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
              vs $39,440 in November
            </p>
          </article>
        </section>

        {/* Charts Row: Revenue vs Collected + Pipeline Funnel */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Revenue vs Collected Bar Chart */}
          <article className="lg:col-span-7 bg-surface border border-outline rounded-md p-6 flex flex-col gap-4 h-full">
            <header className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  Revenue vs. collected
                </h2>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                  Invoiced total vs. cash collected (Jul – Dec 2026)
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  <span className="w-2.5 h-2.5 rounded-sm bg-primary" aria-hidden="true" />
                  <span>Invoiced</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  <span className="w-2.5 h-2.5 rounded-sm bg-accent" aria-hidden="true" />
                  <span>Collected</span>
                </span>
              </div>
            </header>

            <div className="flex-1 flex flex-col justify-end pt-2">
              <svg
                viewBox="0 0 600 220"
                className="w-full h-56"
                role="img"
                aria-label="Bar chart comparing monthly invoiced revenue against collected payments from July to December"
              >
                {/* Grid lines */}
                <line x1="48" y1="20" x2="585" y2="20" stroke="#E4E7EC" strokeWidth="1" />
                <line x1="48" y1="65" x2="585" y2="65" stroke="#E4E7EC" strokeWidth="1" />
                <line x1="48" y1="110" x2="585" y2="110" stroke="#E4E7EC" strokeWidth="1" />
                <line x1="48" y1="155" x2="585" y2="155" stroke="#E4E7EC" strokeWidth="1" />
                <line x1="48" y1="190" x2="585" y2="190" stroke="#D0D5DD" strokeWidth="1" />

                {/* Y labels */}
                <text x="40" y="24" textAnchor="end" fill="#667085" fontSize="11" fontFamily="Inter, sans-serif">$60k</text>
                <text x="40" y="69" textAnchor="end" fill="#667085" fontSize="11" fontFamily="Inter, sans-serif">$45k</text>
                <text x="40" y="114" textAnchor="end" fill="#667085" fontSize="11" fontFamily="Inter, sans-serif">$30k</text>
                <text x="40" y="159" textAnchor="end" fill="#667085" fontSize="11" fontFamily="Inter, sans-serif">$15k</text>
                <text x="40" y="194" textAnchor="end" fill="#667085" fontSize="11" fontFamily="Inter, sans-serif">$0</text>

                {/* Jul */}
                <rect x="76" y="88" width="18" height="102" rx="3" fill="#1F6FEB" />
                <rect x="98" y="96" width="18" height="94" rx="3" fill="#12B76A" />
                <text x="96" y="210" textAnchor="middle" fill="#475467" fontSize="11" fontFamily="Inter, sans-serif">Jul</text>

                {/* Aug */}
                <rect x="164" y="72" width="18" height="118" rx="3" fill="#1F6FEB" />
                <rect x="186" y="80" width="18" height="110" rx="3" fill="#12B76A" />
                <text x="184" y="210" textAnchor="middle" fill="#475467" fontSize="11" fontFamily="Inter, sans-serif">Aug</text>

                {/* Sep */}
                <rect x="252" y="94" width="18" height="96" rx="3" fill="#1F6FEB" />
                <rect x="274" y="102" width="18" height="88" rx="3" fill="#12B76A" />
                <text x="272" y="210" textAnchor="middle" fill="#475467" fontSize="11" fontFamily="Inter, sans-serif">Sep</text>

                {/* Oct */}
                <rect x="340" y="54" width="18" height="136" rx="3" fill="#1F6FEB" />
                <rect x="362" y="68" width="18" height="122" rx="3" fill="#12B76A" />
                <text x="360" y="210" textAnchor="middle" fill="#475467" fontSize="11" fontFamily="Inter, sans-serif">Oct</text>

                {/* Nov */}
                <rect x="428" y="68" width="18" height="122" rx="3" fill="#1F6FEB" />
                <rect x="450" y="76" width="18" height="114" rx="3" fill="#12B76A" />
                <text x="448" y="210" textAnchor="middle" fill="#475467" fontSize="11" fontFamily="Inter, sans-serif">Nov</text>

                {/* Dec */}
                <rect x="516" y="42" width="18" height="148" rx="3" fill="#1F6FEB" />
                <rect x="538" y="62" width="18" height="128" rx="3" fill="#12B76A" />
                <text x="536" y="210" textAnchor="middle" fill="#475467" fontSize="11" fontFamily="Inter, sans-serif">Dec</text>
              </svg>
            </div>
          </article>

          {/* Pipeline Funnel Chart */}
          <article className="lg:col-span-5 bg-surface border border-outline rounded-md p-6 flex flex-col gap-4 h-full">
            <header className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  Pipeline funnel
                </h2>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                  Active deals by stage
                </p>
              </div>
              <Link href="/deals" className="font-label text-[12px] leading-[16px] font-medium text-primary hover:underline">
                View board
              </Link>
            </header>

            <div className="flex flex-col gap-3.5 flex-1 justify-center">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface">Lead (6)</span>
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface tabular-nums">$54,000</span>
                </div>
                <div className="w-full h-2.5 bg-surface-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "100%" }} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface">Qualified (4)</span>
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface tabular-nums">$41,200</span>
                </div>
                <div className="w-full h-2.5 bg-surface-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "76%" }} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface">Proposal (2)</span>
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface tabular-nums">$31,500</span>
                </div>
                <div className="w-full h-2.5 bg-surface-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "58%" }} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface">Negotiation (2)</span>
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface tabular-nums">$21,500</span>
                </div>
                <div className="w-full h-2.5 bg-surface-muted rounded-full overflow-hidden">
                  <div className="h-full bg-warning rounded-full" style={{ width: "40%" }} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface">Won this month (3)</span>
                  <span className="font-label text-[12px] leading-[16px] font-medium text-on-accent-soft tabular-nums">$38,400</span>
                </div>
                <div className="w-full h-2.5 bg-surface-muted rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full" style={{ width: "71%" }} />
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* Bottom Row: Needs Attention + Recent Activity */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Needs Attention */}
          <article className="lg:col-span-7 bg-surface border border-outline rounded-md p-6 flex flex-col gap-4 h-full">
            <header className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  Needs attention
                </h2>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                  Overdue invoices and deals closing this week
                </p>
              </div>
              <span
                role="status"
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-2 rounded-full bg-danger-soft text-on-danger-soft tabular-nums"
              >
                <span className="font-label text-[12px] leading-[16px] font-medium">4</span>
              </span>
            </header>

            <div className="divide-y divide-outline">
              <div className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="material-symbols-outlined text-[20px] text-on-danger-soft shrink-0" aria-hidden="true">
                    receipt_long
                  </span>
                  <div className="min-w-0">
                    <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      INV-2041 · Bayside Architecture
                    </p>
                    <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                      Due 18 Nov 2026 · 18 days overdue
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                    $6,380.00
                  </span>
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-danger-soft text-on-danger-soft"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-danger" aria-hidden="true" />
                    <span className="font-label text-[12px] leading-[16px] font-medium">Overdue</span>
                  </span>
                </div>
              </div>

              <div className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="material-symbols-outlined text-[20px] text-on-danger-soft shrink-0" aria-hidden="true">
                    receipt_long
                  </span>
                  <div className="min-w-0">
                    <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      INV-2040 · Yarra Valley Botanics
                    </p>
                    <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                      Due 15 Nov 2026 · 21 days overdue
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                    $3,520.00
                  </span>
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-danger-soft text-on-danger-soft"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-danger" aria-hidden="true" />
                    <span className="font-label text-[12px] leading-[16px] font-medium">Overdue</span>
                  </span>
                </div>
              </div>

              <div className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="material-symbols-outlined text-[20px] text-on-warning-soft shrink-0" aria-hidden="true">
                    handshake
                  </span>
                  <div className="min-w-0">
                    <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Q1 Enterprise Rollout · Harbourview Logistics
                    </p>
                    <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                      Closing 10 Dec 2026 · Negotiation stage
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                    $14,500.00
                  </span>
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-warning" aria-hidden="true" />
                    <span className="font-label text-[12px] leading-[16px] font-medium">Closes this week</span>
                  </span>
                </div>
              </div>

              <div className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                    request_quote
                  </span>
                  <div className="min-w-0">
                    <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      QT-1084 · Adelaide Solar Works
                    </p>
                    <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                      Accepted by client · Ready to convert to invoice
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                    $8,800.00
                  </span>
                  <Link
                    href="/quotes"
                    className="px-2.5 py-1 rounded-md bg-primary-soft text-on-primary-soft font-label text-[12px] leading-[16px] font-medium hover:bg-primary hover:text-on-primary transition-colors duration-150"
                  >
                    Convert
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* Recent Activity Feed */}
          <article className="lg:col-span-5 bg-surface border border-outline rounded-md p-6 flex flex-col gap-4 h-full">
            <header className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  Recent activity
                </h2>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                  Latest CRM &amp; billing events
                </p>
              </div>
              <Link href="/activity" className="font-label text-[12px] leading-[16px] font-medium text-primary hover:underline">
                See all
              </Link>
            </header>

            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrBxtic8PtwZDJrF15QYt0qkPvQ0Kd_Imb8jVQM59g_VmfFai6GEJqJ0hG3Q2XgGWXFiO78gWDkJxmwHJaStPmvjA_C_KpB9feRHvznR-WcJynhGu3sNV2vawm3FJQrS1NgJ0ruGF1FnIML7bf6L-65xGk_2qGFaBxysue5a37uP3kkKpeqt3qwLVkydVIAX__MpdxTcNIj1Vd-1K0CpFJu0HWiJlyUFqqJad93Fs3GaSTNmEAY9pLn4"
                  alt="Claire Nguyen"
                  className="w-8 h-8 rounded-full object-cover border border-outline shrink-0 mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] leading-[20px] text-on-surface">
                    <span className="font-semibold">Adelaide Solar Works</span> paid{" "}
                    <span className="font-semibold tabular-nums">$9,680.00</span> for INV-2046
                  </p>
                  <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                    Today, 10:42 AM · Stripe EFT
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrCkLQBTqpLYzybgaw-ZN6ndl_0BYFoVKfdBVv8mLBf_Jp-32a69XOWub7QlhWG5CDrixGyacn1PPN3LBzt-Uv8eDz9FBAsrrRqcWWaZ6-_1P-dlZQwFxZwqz8KVNGpXdAHTIta-1vqdkVp1akJWokmhZ3XefuNhyZ7lcXr9y4RqgvAttA-r6XxyccSgO3Utf53WYe1StTCPd0AwsEwvIUtFbGkaHq64FWbe3tQEJtYU9rQobtC9HNY4"
                  alt="Hannah Reid"
                  className="w-8 h-8 rounded-full object-cover border border-outline shrink-0 mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] leading-[20px] text-on-surface">
                    <span className="font-semibold">Hannah Reid</span> logged a call with{" "}
                    <span className="font-semibold">Harbourview Logistics</span>
                  </p>
                  <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                    Yesterday, 4:15 PM · Deal probability updated to 80%
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrBOxVcbG9GXcpYH3XzLc6qfSm7ea8aFrZUhIYz2GeerSZwjcaumKAmiEruli2T8MQzIMboKDAhqwLjmwDVHHbQQRTQUPZwG-ae_bQ0d8cd_uNB8-3nBni-3HVET6iha49o9DCwxsmO79_VSjFus5ilpdy-NmHQ0CfdAPkY8Fz4GbCdS3-UUo_yaLzty0i39lIJetiseVY3P-OauepR271eTpUgYC6HboywkDQa8cSF-WOYng_-f"
                  alt="Sophie Bennett"
                  className="w-8 h-8 rounded-full object-cover border border-outline shrink-0 mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] leading-[20px] text-on-surface">
                    <span className="font-semibold">Sophie Bennett</span> sent{" "}
                    <span className="font-semibold">INV-2048</span> to Southern Cross Coffee
                  </p>
                  <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                    02 Dec 2026 · $4,840.00 incl. GST
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrDYUjaJrzM7-QvenmDnZBeEOCPvCrYYOullVgr0NMgorsLeLJw5JyVG7n-k4jWQkCGibgtKSDoE6Z96exYE6hKKek6FV3e1GX5nVMF5e1XJ-5S4wzvqZMGFB8sk7ye_8u2WjjI_qaNysYwVH1m8CyTDOIQaB6j5lIyZ-yGshxOr8CNAuAex29obUKSfPT3C1Xf1tdwBVgG5ixvSpXwsg7lsb7I_fEZlSgsBXblcFHKoqh_UIK7lBw"
                  alt="Priya Sharma"
                  className="w-8 h-8 rounded-full object-cover border border-outline shrink-0 mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] leading-[20px] text-on-surface">
                    <span className="font-semibold">Bayside Architecture</span> viewed{" "}
                    <span className="font-semibold">INV-2041</span>
                  </p>
                  <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                    01 Dec 2026 · Payment reminder scheduled
                  </p>
                </div>
              </li>
            </ul>
          </article>
        </section>
      </main>
    </AppShell>
  );
}
