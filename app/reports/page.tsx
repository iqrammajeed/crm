import { AppShell } from "@/components/AppShell";

export default function ReportsPage() {
  return (
    <AppShell>
      <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1368px] w-full mx-auto">
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface">
              Reports
            </h1>
            <p className="text-[14px] leading-[20px] text-on-surface-secondary">
              Financial year Q2 (Oct – Dec 2026) · AUD incl. GST
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] font-label font-medium text-on-surface hover:bg-surface-subtle"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                download
              </span>
              <span>Export CSV report</span>
            </button>
          </div>
        </div>

        {/* Top 2 Metric Cards: Deal Conversion Rate & Invoice Collection Time */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-4 h-full">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  Deal conversion rate
                </h2>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                  Qualified leads won in the last 90 days
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-accent-soft text-on-accent-soft font-label text-[12px] leading-[16px] font-medium tabular-nums">
                +4.2%
              </span>
            </header>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-[32px] leading-[40px] tracking-[-0.5px] font-semibold text-on-surface tabular-nums">
                38.5%
              </span>
              <span className="text-[14px] leading-[20px] text-on-surface-secondary">
                15 of 39 deals won
              </span>
            </div>
            <svg viewBox="0 0 420 72" className="w-full h-16" role="img" aria-label="Deal conversion trend line">
              <polyline
                fill="none"
                stroke="#1F6FEB"
                strokeWidth="2"
                points="8,54 78,48 148,50 218,36 288,30 358,22 412,16"
              />
              <circle cx="412" cy="16" r="3.5" fill="#1F6FEB" />
            </svg>
          </article>

          <article className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-4 h-full">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  Invoice collection time
                </h2>
                <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                  Average days from issue to payment
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-accent-soft text-on-accent-soft font-label text-[12px] leading-[16px] font-medium tabular-nums">
                -2.4 days
              </span>
            </header>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-[32px] leading-[40px] tracking-[-0.5px] font-semibold text-on-surface tabular-nums">
                9.2 days
              </span>
              <span className="text-[14px] leading-[20px] text-on-surface-secondary">
                vs 14-day payment terms
              </span>
            </div>
            <svg viewBox="0 0 420 72" className="w-full h-16" role="img" aria-label="Invoice collection time trend line">
              <polyline
                fill="none"
                stroke="#12B76A"
                strokeWidth="2"
                points="8,20 78,26 148,24 218,34 288,42 358,48 412,52"
              />
              <circle cx="412" cy="52" r="3.5" fill="#12B76A" />
            </svg>
          </article>
        </section>

        {/* Bottom Row: Revenue by Customer + Ageing Report */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Revenue by Customer */}
          <article className="lg:col-span-6 bg-surface border border-outline rounded-md p-6 flex flex-col gap-4 h-full">
            <header>
              <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                Revenue by customer
              </h2>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                Top accounts by collected revenue (YTD)
              </p>
            </header>

            <div className="flex flex-col gap-4 pt-2">
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[14px] leading-[20px]">
                  <span className="text-on-surface font-medium">Harbourview Logistics Pty Ltd</span>
                  <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                    $84,150.00
                  </span>
                </div>
                <div className="w-full h-2 bg-surface-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "100%" }} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[14px] leading-[20px]">
                  <span className="text-on-surface font-medium">Adelaide Solar Works</span>
                  <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                    $54,300.00
                  </span>
                </div>
                <div className="w-full h-2 bg-surface-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "65%" }} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[14px] leading-[20px]">
                  <span className="text-on-surface font-medium">Southern Cross Coffee Roasters</span>
                  <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                    $48,620.00
                  </span>
                </div>
                <div className="w-full h-2 bg-surface-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "58%" }} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[14px] leading-[20px]">
                  <span className="text-on-surface font-medium">Bayside Architecture</span>
                  <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                    $36,900.00
                  </span>
                </div>
                <div className="w-full h-2 bg-surface-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "44%" }} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[14px] leading-[20px]">
                  <span className="text-on-surface font-medium">Yarra Valley Botanics</span>
                  <span className="font-title text-[14px] leading-[20px] font-semibold text-on-surface tabular-nums">
                    $22,400.00
                  </span>
                </div>
                <div className="w-full h-2 bg-surface-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "27%" }} />
                </div>
              </div>
            </div>
          </article>

          {/* Ageing Report */}
          <article className="lg:col-span-6 bg-surface border border-outline rounded-md p-6 flex flex-col gap-4 h-full">
            <header>
              <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                Accounts receivable ageing
              </h2>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                Unpaid balances grouped by days past due
              </p>
            </header>

            <div className="border border-outline rounded-md overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-subtle border-b border-outline">
                  <tr className="h-10">
                    <th className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                      Ageing bucket
                    </th>
                    <th className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary text-right">
                      Invoices
                    </th>
                    <th className="px-4 py-2 font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary text-right">
                      Balance (AUD)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline">
                  <tr className="h-10">
                    <td className="px-4 py-2 text-[14px] leading-[20px] text-on-surface">
                      Current (0–30 days)
                    </td>
                    <td className="px-4 py-2 text-[14px] leading-[20px] text-on-surface-secondary text-right tabular-nums">
                      4
                    </td>
                    <td className="px-4 py-2 font-title text-[14px] leading-[20px] font-semibold text-on-surface text-right tabular-nums">
                      $11,990.00
                    </td>
                  </tr>
                  <tr className="h-10">
                    <td className="px-4 py-2 text-[14px] leading-[20px] text-on-warning-soft">
                      31–60 days
                    </td>
                    <td className="px-4 py-2 text-[14px] leading-[20px] text-on-surface-secondary text-right tabular-nums">
                      2
                    </td>
                    <td className="px-4 py-2 font-title text-[14px] leading-[20px] font-semibold text-on-warning-soft text-right tabular-nums">
                      $9,900.00
                    </td>
                  </tr>
                  <tr className="h-10">
                    <td className="px-4 py-2 text-[14px] leading-[20px] text-on-surface-secondary">
                      61–90 days
                    </td>
                    <td className="px-4 py-2 text-[14px] leading-[20px] text-on-surface-secondary text-right tabular-nums">
                      0
                    </td>
                    <td className="px-4 py-2 font-title text-[14px] leading-[20px] font-semibold text-on-surface-secondary text-right tabular-nums">
                      $0.00
                    </td>
                  </tr>
                  <tr className="h-10">
                    <td className="px-4 py-2 text-[14px] leading-[20px] text-on-surface-secondary">
                      90+ days
                    </td>
                    <td className="px-4 py-2 text-[14px] leading-[20px] text-on-surface-secondary text-right tabular-nums">
                      0
                    </td>
                    <td className="px-4 py-2 font-title text-[14px] leading-[20px] font-semibold text-on-surface-secondary text-right tabular-nums">
                      $0.00
                    </td>
                  </tr>
                </tbody>
                <tfoot className="bg-surface-subtle border-t border-outline">
                  <tr className="h-10">
                    <td className="px-4 py-2 font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Total receivable
                    </td>
                    <td className="px-4 py-2 font-title text-[14px] leading-[20px] font-semibold text-on-surface text-right tabular-nums">
                      6
                    </td>
                    <td className="px-4 py-2 font-title text-[14px] leading-[20px] font-semibold text-on-surface text-right tabular-nums">
                      $21,890.00
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </article>
        </section>
      </main>
    </AppShell>
  );
}
