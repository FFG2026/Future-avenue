"use client";

import { useMemo, useState } from "react";
import { Btn, Card, CardTitle, Pill, Tabs, cx } from "@/components/software/demo-ui";

type Channel = "Email" | "Web form" | "Facebook" | "Google";

type Enquiry = {
  id: number;
  channel: Channel;
  from: string;
  subject: string;
  message: string;
  hoursWaiting: number;
  replied: boolean;
};

const initial: Enquiry[] = [
  {
    id: 1,
    channel: "Google",
    from: "Priya Shah",
    subject: "Boiler making a banging noise",
    message:
      "Hi, my boiler has started banging when the heating comes on. Are you able to take a look this week? We're in Rochester, ME1.",
    hoursWaiting: 26,
    replied: false,
  },
  {
    id: 2,
    channel: "Email",
    from: "Graham Pickering",
    subject: "Quote for new bathroom suite",
    message:
      "Good morning. We'd like a quote to replace our bathroom suite (3-piece, ground floor). Photos attached. Could someone ring me on 07700 900412?",
    hoursWaiting: 14,
    replied: false,
  },
  {
    id: 3,
    channel: "Facebook",
    from: "Chloe Whitaker",
    subject: "Messenger: leaking tap",
    message:
      "Hiya, kitchen tap is dripping non-stop. Do you do emergency call-outs on a Sunday?",
    hoursWaiting: 9,
    replied: false,
  },
  {
    id: 4,
    channel: "Web form",
    from: "Mohammed Ali",
    subject: "Landlord safety certificate",
    message:
      "I have two rental flats in Chatham that need gas safety certificates before the end of the month. What are your prices?",
    hoursWaiting: 4,
    replied: false,
  },
  {
    id: 5,
    channel: "Email",
    from: "Sandra Doyle",
    subject: "Thank you + small question",
    message:
      "Thanks for fixing the radiator last week. Quick question: should I bleed the others myself?",
    hoursWaiting: 2,
    replied: false,
  },
  {
    id: 6,
    channel: "Web form",
    from: "Tom Fairbairn",
    subject: "Outside tap installation",
    message: "Can you fit an outside tap at the back of our house in Gillingham?",
    hoursWaiting: 31,
    replied: true,
  },
];

const channelTone: Record<Channel, "blue" | "neutral" | "green" | "amber"> = {
  Email: "neutral",
  "Web form": "green",
  Facebook: "blue",
  Google: "amber",
};

const OVERDUE_HOURS = 12;

function waitLabel(hours: number) {
  if (hours < 24) return `${hours}h`;
  const d = Math.floor(hours / 24);
  const h = hours % 24;
  return h === 0 ? `${d}d` : `${d}d ${h}h`;
}

export function EnquiryWatchdogDemo() {
  const [enquiries, setEnquiries] = useState(initial);
  const [selectedId, setSelectedId] = useState<number>(1);
  const [filter, setFilter] = useState<"all" | "open" | "replied">("all");
  const [hoursSkipped, setHoursSkipped] = useState(0);

  const overdue = useMemo(
    () =>
      enquiries
        .filter((e) => !e.replied && e.hoursWaiting >= OVERDUE_HOURS)
        .sort((a, b) => b.hoursWaiting - a.hoursWaiting),
    [enquiries]
  );

  const visible = enquiries
    .filter((e) =>
      filter === "all" ? true : filter === "open" ? !e.replied : e.replied
    )
    .sort((a, b) => Number(a.replied) - Number(b.replied) || b.hoursWaiting - a.hoursWaiting);

  const selected = enquiries.find((e) => e.id === selectedId) ?? null;

  function markReplied(id: number) {
    setEnquiries((list) => list.map((e) => (e.id === id ? { ...e, replied: true } : e)));
  }

  function skipAhead() {
    setHoursSkipped((h) => h + 6);
    setEnquiries((list) =>
      list.map((e) => (e.replied ? e : { ...e, hoursWaiting: e.hoursWaiting + 6 }))
    );
  }

  function reset() {
    setEnquiries(initial);
    setHoursSkipped(0);
    setSelectedId(1);
    setFilter("all");
  }

  const oldest = overdue[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs
            label="Filter enquiries"
            value={filter}
            onChange={setFilter}
            tabs={[
              { value: "all", label: "All", count: enquiries.length },
              {
                value: "open",
                label: "Needs reply",
                count: enquiries.filter((e) => !e.replied).length,
              },
              {
                value: "replied",
                label: "Replied",
                count: enquiries.filter((e) => e.replied).length,
              },
            ]}
          />
          <div className="flex gap-2">
            <Btn variant="outline" onClick={skipAhead}>
              Skip ahead 6 hours
            </Btn>
            <Btn variant="ghost" onClick={reset}>
              Reset
            </Btn>
          </div>
        </div>
        {hoursSkipped > 0 && (
          <p className="text-xs text-brand-700/70">
            Skipped ahead {hoursSkipped} hours. Watch more enquiries turn red.
          </p>
        )}

        <Card className="!p-0">
          <p className="border-b border-brand-100 px-4 py-3 text-xs text-brand-700/80">
            Hartley &amp; Sons Plumbing, Maidstone: unified inbox (sample data)
          </p>
          <ul className="divide-y divide-brand-100">
            {visible.map((e) => {
              const isOverdue = !e.replied && e.hoursWaiting >= OVERDUE_HOURS;
              const isWarning = !e.replied && !isOverdue && e.hoursWaiting >= 6;
              return (
                <li key={e.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(e.id)}
                    aria-current={selectedId === e.id}
                    className={cx(
                      "flex w-full items-start gap-3 border-l-4 px-4 py-3 text-left transition-colors hover:bg-brand-50",
                      isOverdue ? "border-red-500 bg-red-50/60" : "border-transparent",
                      selectedId === e.id && "ring-2 ring-inset ring-brand-300"
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Pill tone={channelTone[e.channel]}>{e.channel}</Pill>
                        <span className="text-sm font-semibold text-brand-950">
                          {e.from}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-brand-900">
                        {e.subject}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-sm text-brand-700/80">
                        {e.message}
                      </p>
                    </div>
                    <div className="flex-none text-right">
                      {e.replied ? (
                        <Pill tone="green">Replied</Pill>
                      ) : isOverdue ? (
                        <Pill tone="red">Waiting {waitLabel(e.hoursWaiting)}</Pill>
                      ) : isWarning ? (
                        <Pill tone="amber">Waiting {waitLabel(e.hoursWaiting)}</Pill>
                      ) : (
                        <Pill>Waiting {waitLabel(e.hoursWaiting)}</Pill>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
            {visible.length === 0 && (
              <li className="px-4 py-8 text-center text-sm text-brand-700/70">
                Nothing here. Try another filter.
              </li>
            )}
          </ul>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardTitle hint={selected ? selected.channel : undefined}>Selected enquiry</CardTitle>
          {selected ? (
            <>
              <p className="text-sm font-semibold text-brand-950">{selected.from}</p>
              <p className="text-sm text-brand-700/80">{selected.subject}</p>
              <p className="mt-3 rounded-lg bg-sand-50 p-3 text-sm leading-relaxed text-brand-900">
                {selected.message}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Btn
                  onClick={() => markReplied(selected.id)}
                  disabled={selected.replied}
                >
                  {selected.replied ? "Marked as replied" : "Mark replied"}
                </Btn>
                <span className="text-xs text-brand-700/70">
                  {selected.replied
                    ? "This one is off the watch list."
                    : `Waiting ${waitLabel(selected.hoursWaiting)}`}
                </span>
              </div>
            </>
          ) : (
            <p className="text-sm text-brand-700/70">Pick an enquiry from the inbox.</p>
          )}
        </Card>

        <Card>
          <CardTitle hint="Preview, not sent">Alert you would get</CardTitle>
          <div className="mx-auto max-w-xs rounded-[1.5rem] border-4 border-brand-900 bg-white p-3 shadow">
            <p className="text-center text-[10px] font-semibold uppercase tracking-wider text-brand-700/60">
              Text message, 08:05
            </p>
            {oldest ? (
              <div className="mt-2 rounded-2xl rounded-tl-sm bg-brand-100 p-3 text-sm leading-relaxed text-brand-950">
                <p className="font-semibold">
                  {overdue.length} {overdue.length === 1 ? "enquiry has" : "enquiries have"} been waiting 12+ hours.
                </p>
                <ul className="mt-1.5 space-y-0.5">
                  {overdue.slice(0, 3).map((e) => (
                    <li key={e.id}>
                      {e.from} ({e.channel}), {waitLabel(e.hoursWaiting)}
                    </li>
                  ))}
                  {overdue.length > 3 && <li>and {overdue.length - 3} more</li>}
                </ul>
                <p className="mt-1.5 text-brand-700">Oldest first. Tap to reply.</p>
              </div>
            ) : (
              <div className="mt-2 rounded-2xl rounded-tl-sm bg-brand-50 p-3 text-sm text-brand-900">
                No alert needed. Everyone has had a reply within 12 hours.
              </div>
            )}
          </div>
          <p className="mt-3 text-xs text-brand-700/70">
            The alert updates as you mark enquiries replied. Nothing is actually
            texted in this demo.
          </p>
        </Card>
      </div>
    </div>
  );
}
