"use client";

import { useState } from "react";
import {
  Btn,
  Card,
  CardTitle,
  Pill,
  Stars,
  cx,
  textareaClass,
} from "@/components/software/demo-ui";

type Review = {
  id: number;
  name: string;
  rating: number;
  date: string;
  text: string;
  replies: string[];
};

const reviews: Review[] = [
  {
    id: 1,
    name: "Hannah P.",
    rating: 5,
    date: "28 Nov",
    text: "Best flat white in Whitstable and the staff always remember my order. The cinnamon buns are dangerous!",
    replies: [
      "Thank you so much, Hannah! We love seeing you in. We'll make sure there's a cinnamon bun with your name on it next time.",
      "That's lovely to hear, Hannah, thank you. The team will be delighted. See you soon!",
    ],
  },
  {
    id: 2,
    name: "Graham T.",
    rating: 5,
    date: "24 Nov",
    text: "Brilliant breakfast after a walk along the beach. Dog-friendly too, and they brought water out for our spaniel.",
    replies: [
      "Thanks Graham! Walkers and spaniels are always welcome here. Hope to see you both again soon.",
      "What a nice review, thank you. Give your spaniel a pat from us!",
    ],
  },
  {
    id: 3,
    name: "Aisha K.",
    rating: 4,
    date: "20 Nov",
    text: "Great food and lovely atmosphere. Only reason for four stars is we waited a while for the bill at lunchtime.",
    replies: [
      "Thank you, Aisha, and sorry about the wait for the bill. Lunchtimes get busy and we're working on being quicker. We hope to earn that fifth star next time!",
      "Thanks for the kind words and the honest feedback, Aisha. We'll make sure the bill comes faster on your next visit.",
    ],
  },
  {
    id: 4,
    name: "Steve R.",
    rating: 2,
    date: "15 Nov",
    text: "Soup was lukewarm and nobody checked on us. Shame as it was recommended to us.",
    replies: [
      "Hi Steve, I'm sorry your visit wasn't up to scratch. Lukewarm soup isn't what we aim for. Please email us at hello@example.co.uk so we can put it right.",
      "Thank you for telling us, Steve, and apologies. That's not the standard we want. We'd like the chance to make it up to you, so please get in touch.",
    ],
  },
  {
    id: 5,
    name: "Joanne M.",
    rating: 5,
    date: "9 Nov",
    text: "Booked the back room for my mum's 70th. Everything was perfect and nothing was too much trouble.",
    replies: [
      "Joanne, thank you! It was a pleasure to host your mum's 70th. Wishing her a very happy year ahead.",
      "That's so kind, thank you. We loved being part of the celebration. Do come back soon!",
    ],
  },
  {
    id: 6,
    name: "Callum B.",
    rating: 5,
    date: "3 Nov",
    text: "Locals' favourite for a reason. Quick service, friendly team and the best bacon roll around.",
    replies: [
      "Cheers Callum! Glad the bacon roll is hitting the spot. See you again soon.",
      "Thanks very much, Callum. We'll pass that on to the kitchen team.",
    ],
  },
];

const trend = [
  { month: "Jun", rating: 4.2 },
  { month: "Jul", rating: 4.3 },
  { month: "Aug", rating: 4.3 },
  { month: "Sep", rating: 4.4 },
  { month: "Oct", rating: 4.4 },
  { month: "Nov", rating: 4.6 },
];

function TrendChart() {
  const w = 320;
  const h = 130;
  const padX = 28;
  const padY = 18;
  const min = 4.0;
  const max = 5.0;
  const pts = trend.map((p, i) => ({
    x: padX + (i * (w - padX * 2)) / (trend.length - 1),
    y: padY + ((max - p.rating) * (h - padY * 2)) / (max - min),
    ...p,
  }));
  const line = pts.map((p) => `${p.x},${p.y}`).join(" ");
  return (
    <svg
      viewBox={`0 0 ${w} ${h + 18}`}
      className="w-full"
      role="img"
      aria-label="Average Google rating by month: 4.2 in June rising to 4.6 in November"
    >
      {[4.0, 4.5, 5.0].map((v) => {
        const y = padY + ((max - v) * (h - padY * 2)) / (max - min);
        return (
          <g key={v}>
            <line x1={padX} x2={w - padX} y1={y} y2={y} stroke="#dcedd7" />
            <text x={padX - 6} y={y + 3} textAnchor="end" fontSize="9" fill="#2a5c31">
              {v.toFixed(1)}
            </text>
          </g>
        );
      })}
      <polyline fill="none" stroke="#4b8a3d" strokeWidth="2.5" points={line} />
      {pts.map((p, i) => (
        <g key={p.month}>
          <circle cx={p.x} cy={p.y} r={i === pts.length - 1 ? 5 : 3.5} fill="#4b8a3d" />
          <text x={p.x} y={h + 8} textAnchor="middle" fontSize="10" fill="#234a29">
            {p.month}
          </text>
          {i === pts.length - 1 && (
            <text x={p.x} y={p.y - 9} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1c3d22">
              {p.rating.toFixed(1)}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export function ReviewReportDemo() {
  const [drafts, setDrafts] = useState<Record<number, string>>(
    Object.fromEntries(reviews.map((r) => [r.id, r.replies[0]]))
  );
  const [variant, setVariant] = useState<Record<number, number>>({});
  const [approved, setApproved] = useState<Record<number, boolean>>({});

  const approvedCount = Object.values(approved).filter(Boolean).length;

  function tryAnother(r: Review) {
    const next = ((variant[r.id] ?? 0) + 1) % r.replies.length;
    setVariant((v) => ({ ...v, [r.id]: next }));
    setDrafts((d) => ({ ...d, [r.id]: r.replies[next] }));
    setApproved((a) => ({ ...a, [r.id]: false }));
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-brand-800">
          Replies approved:{" "}
          <strong>
            {approvedCount} of {reviews.length}
          </strong>
        </p>
        <Btn
          variant="outline"
          onClick={() => {
            setApproved({});
            setVariant({});
            setDrafts(Object.fromEntries(reviews.map((r) => [r.id, r.replies[0]])));
          }}
        >
          Reset demo
        </Btn>
      </div>

      <div className="overflow-hidden rounded-2xl border border-brand-200 bg-white shadow-sm">
        <div className="space-y-0.5 border-b border-brand-100 bg-sand-50 px-5 py-4 text-xs text-brand-700/80 sm:px-6">
          <p>
            <span className="font-semibold text-brand-900">From:</span> Review report &lt;reports@example.co.uk&gt;
          </p>
          <p>
            <span className="font-semibold text-brand-900">To:</span> Jenny at The Salt Cellar Cafe
          </p>
          <p>
            <span className="font-semibold text-brand-900">Subject:</span> Your November Google review report
          </p>
        </div>

        <div className="space-y-6 px-5 py-6 sm:px-6">
          <div>
            <h2 className="text-xl font-bold text-brand-950">
              The Salt Cellar Cafe, Whitstable
            </h2>
            <p className="text-sm text-brand-700/80">Your November review report (sample data)</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_1.4fr]">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
              <Card className="!p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-700/70">
                  New reviews
                </p>
                <p className="mt-1 text-3xl font-bold text-brand-950">{reviews.length}</p>
                <p className="text-xs text-brand-700/70">4 more than October</p>
              </Card>
              <Card className="!p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-700/70">
                  Average rating
                </p>
                <p className="mt-1 flex items-baseline gap-2 text-3xl font-bold text-brand-950">
                  4.6 <span className="text-sm font-semibold text-brand-600">up from 4.4</span>
                </p>
                <Stars rating={5} />
              </Card>
            </div>
            <Card className="!p-4">
              <CardTitle hint="Last 6 months">Average rating trend</CardTitle>
              <TrendChart />
            </Card>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-brand-900">
              New reviews and suggested replies
            </h3>
            <p className="mt-1 text-xs text-brand-700/70">
              Replies are pre-written examples for this demo. Edit any of them,
              then approve.
            </p>
            <ul className="mt-4 space-y-4">
              {reviews.map((r) => (
                <li
                  key={r.id}
                  className={cx(
                    "rounded-xl border p-4",
                    r.rating <= 2 ? "border-red-200 bg-red-50/40" : "border-brand-100"
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Stars rating={r.rating} />
                    <span className="text-sm font-semibold text-brand-950">{r.name}</span>
                    <span className="text-xs text-brand-700/60">{r.date}</span>
                    {r.rating <= 2 && <Pill tone="red">Needs a careful reply</Pill>}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-brand-900">
                    &ldquo;{r.text}&rdquo;
                  </p>

                  <div className="mt-3 rounded-lg bg-sand-50 p-3">
                    <label
                      htmlFor={`reply-${r.id}`}
                      className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-brand-700"
                    >
                      Suggested reply
                      {approved[r.id] ? <Pill tone="green">Approved</Pill> : <Pill>Draft</Pill>}
                    </label>
                    <textarea
                      id={`reply-${r.id}`}
                      rows={3}
                      value={drafts[r.id]}
                      onChange={(e) => {
                        setDrafts((d) => ({ ...d, [r.id]: e.target.value }));
                        setApproved((a) => ({ ...a, [r.id]: false }));
                      }}
                      className={cx(textareaClass, "mt-2")}
                    />
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Btn
                        onClick={() => setApproved((a) => ({ ...a, [r.id]: true }))}
                        disabled={approved[r.id]}
                      >
                        {approved[r.id] ? "Approved" : "Approve"}
                      </Btn>
                      <Btn variant="outline" onClick={() => tryAnother(r)}>
                        Try another wording
                      </Btn>
                    </div>
                    {approved[r.id] && (
                      <p className="mt-2 text-xs text-brand-700">
                        In a real version, an approved reply would be ready for
                        you to post. In this demo nothing is posted.
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
