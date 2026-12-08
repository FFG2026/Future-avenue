"use client";

import { useState } from "react";
import { Card, CardTitle, Pill, Stars, cx, gbp } from "@/components/software/demo-ui";

type BizKey = "fitters" | "cafe";

type Biz = {
  name: string;
  owner: string;
  type: string;
  salesLabel: string;
  bookingsLabel: string;
  thisWeek: number[];
  lastWeek: number[];
  bookings: [number, number];
  reviews: { count: number; average: number; note: string };
  overdue: Array<{ who: string; ref: string; amount: number; days: number }>;
  changes: string[];
};

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const businesses: Record<BizKey, Biz> = {
  fitters: {
    name: "Kent Kitchen Fitters",
    owner: "Gary",
    type: "Kitchen fitter, Maidstone",
    salesLabel: "Invoiced last week",
    bookingsLabel: "Jobs booked",
    thisWeek: [0, 1850, 0, 1260, 1750, 0, 0],
    lastWeek: [980, 0, 1440, 0, 1500, 0, 0],
    bookings: [7, 5],
    reviews: { count: 3, average: 4.7, note: "All three mention tidiness. One asked about a utility room." },
    overdue: [
      { who: "Mr D. Okafor", ref: "INV-0147", amount: 1620, days: 9 },
      { who: "Barnes Property Lettings", ref: "INV-0149", amount: 250, days: 16 },
    ],
    changes: [
      "Invoiced work is up 24% on last week, mostly from the Sevenoaks kitchen finishing on Thursday.",
      "Two more jobs were booked than last week. Both came from your website form.",
      "Barnes Property Lettings is now 16 days late. This is the oldest unpaid invoice.",
    ],
  },
  cafe: {
    name: "The Salt Cellar Cafe",
    owner: "Jenny",
    type: "Cafe, Whitstable",
    salesLabel: "Takings last week",
    bookingsLabel: "Table bookings",
    thisWeek: [640, 720, 810, 790, 1150, 1480, 625],
    lastWeek: [690, 760, 860, 840, 1210, 1560, 860],
    bookings: [38, 44],
    reviews: { count: 2, average: 4.0, note: "One five-star and one three-star about slow lunchtime service." },
    overdue: [{ who: "Whitstable Rotary Club", ref: "INV-0212", amount: 340, days: 11 }],
    changes: [
      "Takings are down 8% on last week. Sunday was the biggest drop, at £235 less.",
      "Table bookings are down by six. Saturday was full, but midweek was quieter.",
      "A three-star review mentions slow lunchtime service. It is the first in a month.",
    ],
  },
};

const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

function pct(now: number, before: number) {
  if (before === 0) return 0;
  return Math.round(((now - before) / before) * 100);
}

function Delta({ value, suffix = "%" }: { value: number; suffix?: string }) {
  const up = value >= 0;
  return (
    <span className={cx("text-sm font-semibold", up ? "text-brand-600" : "text-red-700")}>
      {up ? "▲" : "▼"} {Math.abs(value)}
      {suffix}
    </span>
  );
}

function WeekChart({ now, before }: { now: number[]; before: number[] }) {
  const w = 300;
  const h = 110;
  const max = Math.max(...now, ...before, 1);
  const group = w / 7;
  return (
    <svg
      viewBox={`0 0 ${w} ${h + 16}`}
      className="w-full"
      role="img"
      aria-label="Daily sales this week compared with last week"
    >
      {days.map((d, i) => {
        const bh = (before[i] / max) * h;
        const nh = (now[i] / max) * h;
        const x = i * group + group * 0.12;
        const bw = group * 0.34;
        return (
          <g key={d}>
            <rect x={x} y={h - bh} width={bw} height={bh} rx="2" fill="#b9dbb0" />
            <rect x={x + bw + 2} y={h - nh} width={bw} height={nh} rx="2" fill="#397232" />
            <text x={i * group + group / 2} y={h + 12} textAnchor="middle" fontSize="9" fill="#234a29">
              {d}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function MondayEmailDemo() {
  const [key, setKey] = useState<BizKey>("fitters");
  const [width, setWidth] = useState<"phone" | "desktop">("desktop");
  const [show, setShow] = useState({
    sales: true,
    bookings: true,
    reviews: true,
    overdue: true,
    changes: true,
  });

  const b = businesses[key];
  const salesNow = sum(b.thisWeek);
  const salesBefore = sum(b.lastWeek);
  const salesPct = pct(salesNow, salesBefore);
  const overdueTotal = b.overdue.reduce((s, o) => s + o.amount, 0);

  const subject = `Monday: ${b.salesLabel.startsWith("Takings") ? "takings" : "invoiced"} ${salesPct >= 0 ? "up" : "down"} ${Math.abs(salesPct)}%, ${b.overdue.length} ${b.overdue.length === 1 ? "invoice" : "invoices"} overdue`;

  const sections: Array<{ k: keyof typeof show; label: string }> = [
    { k: "sales", label: "Sales" },
    { k: "bookings", label: "Bookings" },
    { k: "reviews", label: "New reviews" },
    { k: "overdue", label: "Overdue invoices" },
    { k: "changes", label: "What changed" },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_2fr]">
      <div className="space-y-5">
        <Card>
          <CardTitle>Example business</CardTitle>
          <div role="radiogroup" aria-label="Example business" className="grid gap-2">
            {(Object.keys(businesses) as BizKey[]).map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={key === k}
                onClick={() => setKey(k)}
                className={cx(
                  "rounded-xl border px-4 py-3 text-left transition-colors",
                  key === k
                    ? "border-brand-600 bg-brand-50"
                    : "border-brand-100 hover:bg-brand-50"
                )}
              >
                <span className="block text-sm font-semibold text-brand-950">
                  {businesses[k].name}
                </span>
                <span className="block text-xs text-brand-700/70">{businesses[k].type}</span>
              </button>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle>Choose what goes in the email</CardTitle>
          <div className="grid gap-2">
            {sections.map((s) => (
              <label key={s.k} className="flex cursor-pointer items-center gap-3 text-sm text-brand-900">
                <input
                  type="checkbox"
                  checked={show[s.k]}
                  onChange={() => setShow((v) => ({ ...v, [s.k]: !v[s.k] }))}
                  className="h-4 w-4 accent-brand-600"
                />
                {s.label}
              </label>
            ))}
          </div>
          <div className="mt-4 hidden border-t border-brand-100 pt-4 lg:block">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-700/70">Preview width</p>
            <div className="mt-2 flex gap-2">
              {(["desktop", "phone"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={width === v}
                  onClick={() => setWidth(v)}
                  className={cx(
                    "rounded-full px-3.5 py-1.5 text-sm font-semibold",
                    width === v
                      ? "bg-brand-700 text-white"
                      : "bg-white text-brand-800 ring-1 ring-brand-200 hover:bg-brand-50"
                  )}
                >
                  {v === "desktop" ? "Desktop" : "Phone"}
                </button>
              ))}
            </div>
          </div>
        </Card>
        <p className="text-xs text-brand-700/70">
          This is a preview only. No email is sent in this demo.
        </p>
      </div>

      <div className={cx("mx-auto w-full", width === "phone" ? "max-w-sm" : "max-w-3xl")}>
        <div className="overflow-hidden rounded-2xl border border-brand-200 bg-white shadow-sm">
          <div className="space-y-0.5 border-b border-brand-100 bg-sand-50 px-5 py-4 text-xs text-brand-700/80">
            <p>
              <span className="font-semibold text-brand-900">To:</span> {b.owner}, {b.name}
            </p>
            <p>
              <span className="font-semibold text-brand-900">Subject:</span> {subject}
            </p>
            <p>
              <span className="font-semibold text-brand-900">Sent:</span> Monday, 07:30
            </p>
          </div>

          <div className="space-y-6 px-5 py-6">
            <div>
              <h2 className="text-xl font-bold text-brand-950">Good morning {b.owner}</h2>
              <p className="text-sm text-brand-700/80">Here is how last week compared with the week before.</p>
            </div>

            {show.sales && (
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wide text-brand-700">{b.salesLabel}</h3>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
                  <span className="text-3xl font-bold text-brand-950">{gbp(salesNow)}</span>
                  <Delta value={salesPct} />
                  <span className="text-sm text-brand-700/70">vs {gbp(salesBefore)} the week before</span>
                </p>
                <div className="mt-3">
                  <WeekChart now={b.thisWeek} before={b.lastWeek} />
                  <p className="mt-1 flex gap-4 text-xs text-brand-700/70">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-sm bg-brand-600" /> Last week
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-sm bg-brand-200" /> Week before
                    </span>
                  </p>
                </div>
              </section>
            )}

            {show.bookings && (
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wide text-brand-700">{b.bookingsLabel}</h3>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
                  <span className="text-3xl font-bold text-brand-950">{b.bookings[0]}</span>
                  <Delta value={b.bookings[0] - b.bookings[1]} suffix="" />
                  <span className="text-sm text-brand-700/70">vs {b.bookings[1]} the week before</span>
                </p>
              </section>
            )}

            {show.reviews && (
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wide text-brand-700">New Google reviews</h3>
                <p className="mt-1 flex flex-wrap items-center gap-3">
                  <span className="text-3xl font-bold text-brand-950">{b.reviews.count}</span>
                  <Stars rating={Math.round(b.reviews.average)} />
                  <span className="text-sm text-brand-700/70">average {b.reviews.average.toFixed(1)}</span>
                </p>
                <p className="mt-1 text-sm text-brand-800">{b.reviews.note}</p>
              </section>
            )}

            {show.overdue && (
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wide text-brand-700">Overdue invoices</h3>
                <p className="mt-1 text-3xl font-bold text-red-700">{gbp(overdueTotal)}</p>
                <ul className="mt-2 divide-y divide-brand-100 rounded-lg border border-brand-100">
                  {b.overdue.map((o) => (
                    <li key={o.ref} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-sm">
                      <span className="text-brand-900">
                        {o.who} <span className="text-brand-700/60">({o.ref})</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="font-semibold text-brand-950">{gbp(o.amount)}</span>
                        <Pill tone="red">{o.days} days late</Pill>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {show.changes && (
              <section className="rounded-xl bg-brand-50 p-4">
                <h3 className="text-xs font-bold uppercase tracking-wide text-brand-700">What changed</h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-brand-900">
                  {b.changes.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </section>
            )}

            {!Object.values(show).some(Boolean) && (
              <p className="rounded-lg bg-sand-50 p-4 text-sm text-brand-800">
                Every section is switched off. Tick at least one to see the email.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
