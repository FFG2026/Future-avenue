"use client";

import { useState } from "react";
import {
  Btn,
  Card,
  CardTitle,
  Pill,
  Tabs,
  cx,
  textareaClass,
} from "@/components/software/demo-ui";

type Msg = {
  id: number;
  from: "auto" | "customer" | "owner" | "review";
  text: string;
  time: string;
};

type Call = {
  id: number;
  who: string;
  number: string;
  when: string;
  type: "missed" | "answered";
  thread: Msg[];
  reviewSent: boolean;
};

const BUSINESS = "Dave's Electrical";

const defaultTemplates = {
  missed:
    "Sorry we missed you! This is {business}. We're on a job right now but will call you back as soon as we can. Reply here with what you need and your postcode and we'll get back to you.",
  review:
    "Thanks for choosing {business}! If you were happy with the work, a quick Google review would really help us: g.page/example-review-link. Thank you!",
};

const sampleCallers = [
  { who: "Unknown caller", number: "07700 900731", reply: "Hi, our oven has tripped the fuse. Can someone come out today? We're in ME7." },
  { who: "Lisa Hammond", number: "07700 900562", reply: "Hello, I'd like a quote for a new consumer unit please. Evenings are best for me." },
  { who: "Unknown caller", number: "01634 960318", reply: "Hi, looking for an electrician to put in outdoor lights. Are you taking new jobs?" },
];

function fillTemplate(t: string) {
  return t.replaceAll("{business}", BUSINESS);
}

let msgId = 100;
const nextId = () => ++msgId;

const initialCalls: Call[] = [
  {
    id: 1,
    who: "Unknown caller",
    number: "07700 900155",
    when: "Today, 09:12",
    type: "missed",
    reviewSent: false,
    thread: [
      { id: 1, from: "auto", text: fillTemplate(defaultTemplates.missed), time: "09:12" },
      { id: 2, from: "customer", text: "Hi, need a double socket fitting in my garage. Any chance this week? Thanks, Ravi", time: "09:20" },
    ],
  },
  {
    id: 2,
    who: "Mrs Jackson",
    number: "07700 900204",
    when: "Today, 08:40",
    type: "answered",
    reviewSent: false,
    thread: [],
  },
  {
    id: 3,
    who: "Ian Bell",
    number: "07700 900286",
    when: "Today, 11:03",
    type: "missed",
    reviewSent: false,
    thread: [{ id: 3, from: "auto", text: fillTemplate(defaultTemplates.missed), time: "11:03" }],
  },
  {
    id: 4,
    who: "Mrs Patricia Evans",
    number: "01632 960456",
    when: "Yesterday, 17:45",
    type: "missed",
    reviewSent: false,
    thread: [
      { id: 4, from: "auto", text: fillTemplate(defaultTemplates.missed), time: "17:45" },
      { id: 5, from: "customer", text: "Hello, the hall light keeps flickering. Could you pop round Thursday?", time: "18:02" },
      { id: 6, from: "owner", text: "Hi Patricia, Dave here. Thursday morning works, I'll be with you around 9.", time: "18:30" },
    ],
  },
];

export function MissedCallDemo() {
  const [calls, setCalls] = useState(initialCalls);
  const [selectedId, setSelectedId] = useState(1);
  const [templates, setTemplates] = useState(defaultTemplates);
  const [tab, setTab] = useState<"calls" | "templates">("calls");
  const [draft, setDraft] = useState("");
  const [callerIndex, setCallerIndex] = useState(0);

  const selected = calls.find((c) => c.id === selectedId) ?? calls[0];

  function patch(id: number, fn: (c: Call) => Call) {
    setCalls((list) => list.map((c) => (c.id === id ? fn(c) : c)));
  }

  function addMessage(id: number, from: Msg["from"], text: string) {
    patch(id, (c) => ({
      ...c,
      thread: [...c.thread, { id: nextId(), from, text, time: "Just now" }],
      reviewSent: c.reviewSent || from === "review",
    }));
  }

  function simulateMissedCall() {
    const caller = sampleCallers[callerIndex % sampleCallers.length];
    setCallerIndex((i) => i + 1);
    const id = nextId();
    const call: Call = {
      id,
      who: caller.who,
      number: caller.number,
      when: "Just now",
      type: "missed",
      reviewSent: false,
      thread: [
        { id: nextId(), from: "auto", text: fillTemplate(templates.missed), time: "Just now" },
      ],
    };
    setCalls((list) => [call, ...list]);
    setSelectedId(id);
    setTab("calls");
  }

  function simulateReply() {
    const caller = sampleCallers[selected.id % sampleCallers.length];
    addMessage(selected.id, "customer", caller.reply);
  }

  function sendOwner() {
    const text = draft.trim();
    if (!text) return;
    addMessage(selected.id, "owner", text);
    setDraft("");
  }

  const missedCount = calls.filter((c) => c.type === "missed").length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          label="Demo sections"
          value={tab}
          onChange={setTab}
          tabs={[
            { value: "calls", label: "Calls and texts" },
            { value: "templates", label: "Message templates" },
          ]}
        />
        <Btn onClick={simulateMissedCall}>Simulate a missed call</Btn>
      </div>

      {tab === "templates" ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardTitle hint="Sent automatically after a missed call">
              Missed-call text
            </CardTitle>
            <label htmlFor="tpl-missed" className="sr-only">
              Missed-call text wording
            </label>
            <textarea
              id="tpl-missed"
              rows={5}
              className={textareaClass}
              value={templates.missed}
              onChange={(e) => setTemplates((t) => ({ ...t, missed: e.target.value }))}
            />
            <p className="mt-2 rounded-lg bg-sand-50 p-3 text-sm text-brand-900">
              <span className="font-semibold">Preview: </span>
              {fillTemplate(templates.missed)}
            </p>
          </Card>
          <Card>
            <CardTitle hint="Sent when you mark a job done">
              Review-request text
            </CardTitle>
            <label htmlFor="tpl-review" className="sr-only">
              Review request wording
            </label>
            <textarea
              id="tpl-review"
              rows={5}
              className={textareaClass}
              value={templates.review}
              onChange={(e) => setTemplates((t) => ({ ...t, review: e.target.value }))}
            />
            <p className="mt-2 rounded-lg bg-sand-50 p-3 text-sm text-brand-900">
              <span className="font-semibold">Preview: </span>
              {fillTemplate(templates.review)}
            </p>
          </Card>
          <p className="text-xs text-brand-700/70 md:col-span-2">
            Use {"{business}"} to insert your business name. Changes apply to
            new missed calls and review requests in this demo. No texts are
            actually sent.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Card className="!p-0">
            <p className="border-b border-brand-100 px-4 py-3 text-xs text-brand-700/80">
              {BUSINESS}, Medway: call log (sample data). {missedCount} missed.
            </p>
            <ul className="divide-y divide-brand-100">
              {calls.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    aria-current={selected.id === c.id}
                    className={cx(
                      "flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-brand-50",
                      selected.id === c.id && "bg-brand-50 ring-2 ring-inset ring-brand-300"
                    )}
                  >
                    <span>
                      <span className="block text-sm font-semibold text-brand-950">{c.who}</span>
                      <span className="block text-sm text-brand-700/80">{c.number}</span>
                      <span className="block text-xs text-brand-700/60">{c.when}</span>
                    </span>
                    <span className="flex flex-col items-end gap-1">
                      <Pill tone={c.type === "missed" ? "red" : "green"}>
                        {c.type === "missed" ? "Missed" : "Answered"}
                      </Pill>
                      {c.type === "missed" && <Pill tone="blue">Text sent</Pill>}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardTitle hint={selected.number}>{selected.who}</CardTitle>
            {selected.thread.length === 0 ? (
              <p className="rounded-lg bg-sand-50 p-4 text-sm text-brand-800">
                You answered this call, so no automatic text was sent. Try
                &ldquo;Simulate a missed call&rdquo; or pick a missed call.
              </p>
            ) : (
              <>
                <div
                  className="space-y-2.5 rounded-xl bg-sand-50 p-3"
                  aria-live="polite"
                >
                  {selected.thread.map((m) => (
                    <div
                      key={m.id}
                      className={cx(
                        "flex flex-col",
                        m.from === "customer" ? "items-start" : "items-end"
                      )}
                    >
                      <div
                        className={cx(
                          "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                          m.from === "customer"
                            ? "rounded-tl-sm bg-white text-brand-950 ring-1 ring-brand-100"
                            : m.from === "review"
                              ? "rounded-tr-sm bg-amber-100 text-amber-950"
                              : "rounded-tr-sm bg-brand-600 text-white"
                        )}
                      >
                        {m.text}
                      </div>
                      <span className="mt-0.5 text-[11px] text-brand-700/60">
                        {m.from === "auto" && "Automatic text, "}
                        {m.from === "review" && "Review request, "}
                        {m.from === "owner" && "You, "}
                        {m.from === "customer" && "Customer, "}
                        {m.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex gap-2">
                  <label htmlFor="owner-reply" className="sr-only">
                    Your reply
                  </label>
                  <input
                    id="owner-reply"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendOwner()}
                    placeholder="Type a reply (demo only)"
                    className="min-w-0 flex-1 rounded-lg border border-brand-200 px-3 py-2 text-base outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 sm:text-sm"
                  />
                  <Btn onClick={sendOwner} disabled={!draft.trim()}>
                    Send
                  </Btn>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-brand-100 pt-4">
                  <Btn variant="outline" onClick={simulateReply}>
                    Simulate customer reply
                  </Btn>
                  <Btn
                    onClick={() =>
                      addMessage(selected.id, "review", fillTemplate(templates.review))
                    }
                    disabled={selected.reviewSent}
                  >
                    {selected.reviewSent ? "Review request sent" : "Job done: send review request"}
                  </Btn>
                </div>
                <p className="mt-2 text-xs text-brand-700/70">
                  No real texts are sent. In this demo everything stays in your
                  browser.
                </p>
              </>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
