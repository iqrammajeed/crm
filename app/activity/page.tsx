"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";

type ComposerMode = "note" | "call" | "email";

interface TaskItem {
  id: string;
  title: string;
  due: string;
  isDueToday?: boolean;
  completed: boolean;
}

const INITIAL_TASKS: TaskItem[] = [
  {
    id: "t1",
    title: "Confirm INV-2041 payment with Priya",
    due: "Due today · Bayside Architecture",
    isDueToday: true,
    completed: false,
  },
  {
    id: "t2",
    title: "Send signed MSA to Harbourview",
    due: "Due 08 Dec · Hannah Reid",
    completed: false,
  },
  {
    id: "t3",
    title: "Convert QT-1084 to deposit invoice",
    due: "Due 09 Dec · Adelaide Solar Works",
    completed: false,
  },
  {
    id: "t4",
    title: "Send December retainer INV-2048",
    due: "Completed 02 Dec",
    completed: true,
  },
];

export default function NotesActivityPage() {
  const [mode, setMode] = useState<ComposerMode>("note");
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <AppShell>
      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1368px] w-full mx-auto items-start">
        {/* Left 8 Cols: Composer + Activity Stream */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-on-surface">
              Notes &amp; activity
            </h1>
            <p className="text-[14px] leading-[20px] text-on-surface-secondary">
              Log customer calls, emails, and internal notes linked to deals and invoices
            </p>
          </div>

          {/* Add-note / Call / Email Composer */}
          <section className="bg-surface border border-outline rounded-md p-5 flex flex-col gap-4">
            <div className="flex items-center gap-2 border-b border-outline pb-3">
              <button
                type="button"
                onClick={() => setMode("note")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-label text-[12px] leading-[16px] font-medium transition-colors duration-150 ${
                  mode === "note"
                    ? "bg-primary-soft text-on-primary-soft"
                    : "text-on-surface-secondary hover:bg-surface-subtle"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  edit_note
                </span>
                <span>Add note</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("call")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-label text-[12px] leading-[16px] font-medium transition-colors duration-150 ${
                  mode === "call"
                    ? "bg-primary-soft text-on-primary-soft"
                    : "text-on-surface-secondary hover:bg-surface-subtle"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  call
                </span>
                <span>Log call</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("email")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-label text-[12px] leading-[16px] font-medium transition-colors duration-150 ${
                  mode === "email"
                    ? "bg-primary-soft text-on-primary-soft"
                    : "text-on-surface-secondary hover:bg-surface-subtle"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  mail
                </span>
                <span>Log email</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  Customer
                </span>
                <select className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary">
                  <option>Harbourview Logistics Pty Ltd</option>
                  <option>Southern Cross Coffee Roasters</option>
                  <option>Bayside Architecture</option>
                  <option>Adelaide Solar Works</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-secondary">
                  Linked deal or invoice
                </span>
                <select className="px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary">
                  <option>Q1 Enterprise Rollout ($42,500)</option>
                  <option>INV-2047 ($14,300.00)</option>
                </select>
              </label>
            </div>

            <textarea
              rows={3}
              placeholder="Write a note or summary of your call..."
              className="w-full px-3 py-2 rounded-md bg-surface border border-outline-strong text-[14px] leading-[20px] text-on-surface placeholder:text-on-surface-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
            />

            <div className="flex items-center justify-between">
              <span className="text-[12px] leading-[16px] text-on-surface-tertiary">
                Visible to all team members on this account
              </span>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft transition-colors duration-150"
              >
                <span className="font-label text-[14px] leading-[20px] font-medium">
                  Save note
                </span>
              </button>
            </div>
          </section>

          {/* Activity Feed */}
          <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-5">
            <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
              Recent logs
            </h2>

            <div className="divide-y divide-outline">
              <article className="py-4 first:pt-0 flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    call
                  </span>
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Call with Liam Gallagher · Harbourview Logistics
                    </p>
                    <span className="text-[12px] leading-[16px] text-on-surface-tertiary shrink-0">
                      Yesterday, 4:15 PM
                    </span>
                  </div>
                  <p className="text-[14px] leading-[20px] text-on-surface-secondary mt-1">
                    Confirmed 50% deposit invoice will be settled on 12 Dec. Legal signed off on SLA addendum.
                  </p>
                  <p className="text-[12px] leading-[16px] text-on-surface-tertiary mt-2">
                    Logged by Hannah Reid · Deal: Q1 Enterprise Rollout
                  </p>
                </div>
              </article>

              <article className="py-4 flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-danger-soft text-on-danger-soft flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    mail
                  </span>
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Payment reminder sent · Bayside Architecture
                    </p>
                    <span className="text-[12px] leading-[16px] text-on-surface-tertiary shrink-0">
                      04 Dec 2026
                    </span>
                  </div>
                  <p className="text-[14px] leading-[20px] text-on-surface-secondary mt-1">
                    Sent polite follow-up for overdue invoice INV-2041 ($6,380.00). Priya confirmed accounts payable run is Friday.
                  </p>
                  <p className="text-[12px] leading-[16px] text-on-surface-tertiary mt-2">
                    Logged by Sophie Bennett · Invoice: INV-2041
                  </p>
                </div>
              </article>

              <article className="py-4 last:pb-0 flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-surface-muted text-on-surface-muted flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    edit_note
                  </span>
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-title text-[14px] leading-[20px] font-semibold text-on-surface">
                      Internal note · Southern Cross Coffee Roasters
                    </p>
                    <span className="text-[12px] leading-[16px] text-on-surface-tertiary shrink-0">
                      02 Dec 2026
                    </span>
                  </div>
                  <p className="text-[14px] leading-[20px] text-on-surface-secondary mt-1">
                    Claire asked to include Melbourne warehouse training hours in the Q1 wholesale portal quote.
                  </p>
                  <p className="text-[12px] leading-[16px] text-on-surface-tertiary mt-2">
                    Logged by Sophie Bennett · Deal: Wholesale Portal
                  </p>
                </div>
              </article>
            </div>
          </section>
        </div>

        {/* Right 4 Cols: Task Checklist */}
        <aside className="lg:col-span-4 bg-surface border border-outline rounded-md p-6 flex flex-col gap-4">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                Task checklist
              </h2>
              <p className="text-[12px] leading-[16px] text-on-surface-tertiary">
                4 open follow-ups
              </p>
            </div>
            <button
              type="button"
              className="font-label text-[12px] leading-[16px] font-medium text-primary hover:underline"
            >
              + Add task
            </button>
          </header>

          <ul className="flex flex-col gap-3">
            {tasks.map((task) => (
              <li
                key={task.id}
                className={`p-3 rounded-md border border-outline flex items-start gap-3 ${
                  task.completed ? "bg-surface-subtle" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  aria-label={task.title}
                  className="mt-0.5 rounded-sm border-outline-strong text-primary focus:ring-primary"
                />
                <div className="min-w-0">
                  <p
                    className={`font-title text-[14px] leading-[20px] font-semibold ${
                      task.completed ? "text-on-surface-secondary line-through" : "text-on-surface"
                    }`}
                  >
                    {task.title}
                  </p>
                  <p
                    className={`text-[12px] leading-[16px] ${
                      task.isDueToday && !task.completed
                        ? "text-on-danger-soft"
                        : task.completed
                        ? "text-on-surface-secondary"
                        : "text-on-surface-tertiary"
                    }`}
                  >
                    {task.due}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </main>
    </AppShell>
  );
}
