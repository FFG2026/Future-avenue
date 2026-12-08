"use client";

import { useState } from "react";
import {
  Btn,
  Card,
  CardTitle,
  Pill,
  cx,
  gbp,
  textareaClass,
} from "@/components/software/demo-ui";

type Job = {
  id: number;
  customer: string;
  job: string;
  amount: number;
  doneOn: string;
  invoiced: boolean;
  invoiceNo: string | null;
  days: number;
  paid: boolean;
};

const initialJobs: Job[] = [
  { id: 1, customer: "Mrs Eleanor Walsh", job: "Kitchen repaint, Sevenoaks", amount: 840, doneOn: "24 Nov", invoiced: false, invoiceNo: null, days: 0, paid: false },
  { id: 2, customer: "Barnes Property Lettings", job: "Rewire of 2-bed flat, Gillingham", amount: 2350, doneOn: "21 Nov", invoiced: false, invoiceNo: null, days: 0, paid: false },
  { id: 3, customer: "Mr Daniel Okafor", job: "Patio laying, Maidstone", amount: 1620, doneOn: "12 Nov", invoiced: true, invoiceNo: "INV-0147", days: 9, paid: false },
  { id: 4, customer: "The Old Forge Pub", job: "Emergency boiler replacement", amount: 1980, doneOn: "17 Nov", invoiced: true, invoiceNo: "INV-0151", days: 5, paid: false },
  { id: 5, customer: "Kerry-Ann Mitchell", job: "Fence panels, Rochester", amount: 460, doneOn: "20 Nov", invoiced: true, invoiceNo: "INV-0153", days: 1, paid: false },
  { id: 6, customer: "Mr Paul Hendry", job: "Gutter clear and repair", amount: 195, doneOn: "4 Nov", invoiced: true, invoiceNo: "INV-0139", days: 12, paid: true },
];

const initialTemplates = [
  {
    day: 3,
    label: "Day 3: friendly nudge",
    text: "Hi {customer}, just a quick note that invoice {invoice} for {amount} was sent a few days ago. If you've already paid, thank you and please ignore this. Bank details are on the invoice. Thanks, Hartley & Sons.",
  },
  {
    day: 7,
    label: "Day 7: payment due",
    text: "Hi {customer}, invoice {invoice} for {amount} is now due. Could you let us know when we can expect payment? Happy to help if anything is unclear. Thanks, Hartley & Sons.",
  },
  {
    day: 14,
    label: "Day 14: overdue",
    text: "Hi {customer}, invoice {invoice} for {amount} is now a week past its due date. Please could you arrange payment, or give us a call on 01632 960123 if there's a problem? Thank you, Hartley & Sons.",
  },
];

const DUE_AFTER_DAYS = 7;

function statusOf(job: Job) {
  if (!job.invoiced) return { label: "Not invoiced", tone: "amber" as const };
  if (job.paid) return { label: "Paid", tone: "green" as const };
  if (job.days > DUE_AFTER_DAYS) return { label: "Overdue", tone: "red" as const };
  if (job.days >= 3) return { label: "Chasing", tone: "blue" as const };
  return { label: "Invoiced", tone: "neutral" as const };
}

function fill(text: string, job: Job) {
  return text
    .replaceAll("{customer}", job.customer)
    .replaceAll("{invoice}", job.invoiceNo ?? "INV-0000")
    .replaceAll("{amount}", gbp(job.amount, true));
}

export function InvoiceNudgerDemo() {
  const [jobs, setJobs] = useState(initialJobs);
  const [selectedId, setSelectedId] = useState(1);
  const [templates, setTemplates] = useState(initialTemplates);
  const [nextInvoice, setNextInvoice] = useState(154);

  const selected = jobs.find((j) => j.id === selectedId)!;
  const notInvoiced = jobs.filter((j) => !j.invoiced);
  const outstanding = jobs
    .filter((j) => j.invoiced && !j.paid)
    .reduce((sum, j) => sum + j.amount, 0);
  const unbilled = notInvoiced.reduce((sum, j) => sum + j.amount, 0);

  function update(id: number, patch: Partial<Job>) {
    setJobs((list) => list.map((j) => (j.id === id ? { ...j, ...patch } : j)));
  }

  function createInvoice(id: number) {
    update(id, {
      invoiced: true,
      invoiceNo: `INV-0${nextInvoice}`,
      days: 0,
    });
    setNextInvoice((n) => n + 1);
  }

  const status = statusOf(selected);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.25fr]">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Card className="!p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-700/70">
              Done but not invoiced
            </p>
            <p className="mt-1 text-2xl font-bold text-amber-700">{gbp(unbilled)}</p>
            <p className="text-xs text-brand-700/70">{notInvoiced.length} jobs</p>
          </Card>
          <Card className="!p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-700/70">
              Waiting to be paid
            </p>
            <p className="mt-1 text-2xl font-bold text-brand-950">{gbp(outstanding)}</p>
            <p className="text-xs text-brand-700/70">Payment due within {DUE_AFTER_DAYS} days</p>
          </Card>
        </div>

        <Card className="!p-0">
          <p className="border-b border-brand-100 px-4 py-3 text-xs text-brand-700/80">
            Jobs marked as done (sample data)
          </p>
          <ul className="divide-y divide-brand-100">
            {jobs.map((job) => {
              const s = statusOf(job);
              return (
                <li key={job.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(job.id)}
                    aria-current={selectedId === job.id}
                    className={cx(
                      "flex w-full items-start justify-between gap-3 border-l-4 px-4 py-3 text-left hover:bg-brand-50",
                      !job.invoiced ? "border-amber-400 bg-amber-50/50" : "border-transparent",
                      selectedId === job.id && "ring-2 ring-inset ring-brand-300"
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-brand-950">
                        {job.customer}
                      </span>
                      <span className="block text-sm text-brand-700/80">{job.job}</span>
                      <span className="block text-xs text-brand-700/60">
                        Done {job.doneOn}
                      </span>
                    </span>
                    <span className="flex-none text-right">
                      <span className="block text-sm font-bold text-brand-950">
                        {gbp(job.amount)}
                      </span>
                      <span className="mt-1 inline-block">
                        <Pill tone={s.tone}>{s.label}</Pill>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardTitle hint={selected.invoiceNo ?? "No invoice yet"}>
            {selected.customer}
          </CardTitle>
          <p className="text-sm text-brand-800">
            {selected.job}, {gbp(selected.amount, true)}
          </p>

          {!selected.invoiced ? (
            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm text-amber-900">
                This job was finished on {selected.doneOn} but no invoice has
                been raised.
              </p>
              <div className="mt-3">
                <Btn onClick={() => createInvoice(selected.id)}>Create invoice</Btn>
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Pill tone={status.tone}>{status.label}</Pill>
                <span className="text-sm text-brand-800">
                  Invoice {selected.invoiceNo} sent {selected.days}{" "}
                  {selected.days === 1 ? "day" : "days"} ago
                </span>
              </div>

              <div>
                <label
                  htmlFor="days-slider"
                  className="text-sm font-medium text-brand-900"
                >
                  Days since invoice sent: {selected.days}
                </label>
                <input
                  id="days-slider"
                  type="range"
                  min={0}
                  max={21}
                  value={selected.days}
                  disabled={selected.paid}
                  onChange={(e) =>
                    update(selected.id, { days: Number(e.target.value) })
                  }
                  className="mt-2 w-full accent-brand-600"
                />
                <p className="text-xs text-brand-700/70">
                  Drag to move time forward and see which reminders would have
                  gone out.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Btn
                  onClick={() => update(selected.id, { paid: !selected.paid })}
                  variant={selected.paid ? "outline" : "primary"}
                >
                  {selected.paid ? "Undo: mark as unpaid" : "Mark as paid"}
                </Btn>
              </div>
            </div>
          )}
        </Card>

        {selected.invoiced && (
          <Card>
            <CardTitle hint="Edit the wording, preview updates below">
              Reminder timeline
            </CardTitle>
            <ol className="space-y-5">
              {templates.map((t, i) => {
                const sent = !selected.paid && selected.days >= t.day;
                const cancelled = selected.paid && selected.days < t.day;
                return (
                  <li key={t.day} className="relative pl-8">
                    <span
                      className={cx(
                        "absolute left-0 top-0.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                        sent
                          ? "bg-brand-600 text-white"
                          : "bg-sand-100 text-brand-700 ring-1 ring-brand-200"
                      )}
                    >
                      {sent ? "✓" : i + 1}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-brand-950">{t.label}</p>
                      {sent && <Pill tone="green">Would have been sent</Pill>}
                      {cancelled && <Pill>Cancelled: paid</Pill>}
                      {!sent && !cancelled && (
                        <Pill>Scheduled for day {t.day}</Pill>
                      )}
                    </div>
                    <label htmlFor={`tpl-${t.day}`} className="sr-only">
                      Wording for the day {t.day} reminder
                    </label>
                    <textarea
                      id={`tpl-${t.day}`}
                      rows={4}
                      value={t.text}
                      onChange={(e) =>
                        setTemplates((list) =>
                          list.map((x) =>
                            x.day === t.day ? { ...x, text: e.target.value } : x
                          )
                        )
                      }
                      className={cx(textareaClass, "mt-2")}
                    />
                    <p className="mt-1.5 rounded-lg bg-sand-50 p-2.5 text-xs leading-relaxed text-brand-800">
                      <span className="font-semibold">Preview: </span>
                      {fill(t.text, selected)}
                    </p>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 text-xs text-brand-700/70">
              Use {"{customer}"}, {"{invoice}"} and {"{amount}"} in your wording.
              Nothing is actually sent in this demo.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
