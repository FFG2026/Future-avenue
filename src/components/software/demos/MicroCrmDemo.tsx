"use client";

import { useState } from "react";
import {
  Btn,
  Card,
  CardTitle,
  Pill,
  Tabs,
  cx,
  gbp,
  textareaClass,
} from "@/components/software/demo-ui";

type TradeKey = "groomer" | "plumber" | "salon";

type Customer = {
  id: number;
  name: string;
  phone: string;
  notes: string;
  repeatWeeks: number;
  dueInDays: number;
  detail: string;
};

type Appointment = {
  id: number;
  customerId: number;
  date: string;
  time: string;
  service: string;
};

type Service = { name: string; price: number };

type TradeConfig = {
  label: string;
  business: string;
  notesLabel: string;
  detailLabel: string;
  services: Service[];
  reminder: string;
  customers: Customer[];
  appointments: Appointment[];
};

const dates = ["Wed 9 Dec", "Thu 10 Dec", "Fri 11 Dec", "Sat 12 Dec", "Mon 14 Dec", "Tue 15 Dec", "Wed 16 Dec"];
const times = ["09:00", "10:30", "12:00", "14:00", "15:30"];

const trades: Record<TradeKey, TradeConfig> = {
  groomer: {
    label: "Dog groomer",
    business: "Paws & Whiskers Grooming, Faversham",
    notesLabel: "Notes (pet name, coat, quirks)",
    detailLabel: "Pet",
    services: [
      { name: "Full groom", price: 45 },
      { name: "Bath and brush", price: 30 },
      { name: "Nail trim", price: 10 },
    ],
    reminder:
      "Hi {first}, it's been a few weeks since {detail}'s last groom at Paws & Whiskers. Would you like to book the next one? Reply with a day that suits you.",
    customers: [
      { id: 1, name: "Sarah Collins", phone: "07700 900311", detail: "Bella", notes: "Bella, cockapoo, 14 months. Nervous of the dryer, so go slowly. Blade 5 on body, scissor legs.", repeatWeeks: 6, dueInDays: -3 },
      { id: 2, name: "Mark Teague", phone: "07700 900327", detail: "Bruno", notes: "Bruno, French bulldog. Sensitive skin: oatmeal shampoo only. Wipe face folds.", repeatWeeks: 8, dueInDays: 5 },
      { id: 3, name: "Priya Nair", phone: "07700 900348", detail: "Mochi", notes: "Mochi, shih tzu. Teddy-bear cut, keep ears long. Owner prefers text, not calls.", repeatWeeks: 5, dueInDays: 2 },
      { id: 4, name: "Aisling Byrne", phone: "07700 900395", detail: "Murphy", notes: "Murphy, Irish setter. Heavy feathering, needs de-matting. Drop-off before 9am.", repeatWeeks: 8, dueInDays: 20 },
    ],
    appointments: [
      { id: 1, customerId: 3, date: "Wed 9 Dec", time: "10:30", service: "Full groom" },
      { id: 2, customerId: 2, date: "Fri 11 Dec", time: "09:00", service: "Bath and brush" },
      { id: 3, customerId: 1, date: "Sat 12 Dec", time: "12:00", service: "Full groom" },
    ],
  },
  plumber: {
    label: "Plumber",
    business: "Hartley & Sons Plumbing, Maidstone",
    notesLabel: "Notes (boiler, access, property)",
    detailLabel: "Boiler",
    services: [
      { name: "Boiler service", price: 85 },
      { name: "Gas safety certificate", price: 65 },
      { name: "Call-out and repair", price: 70 },
    ],
    reminder:
      "Hi {first}, your {detail} is due its annual service. Booking now keeps your warranty valid. Reply with a day that suits you and we'll sort it.",
    customers: [
      { id: 1, name: "Alan Greer", phone: "07700 900412", detail: "Worcester Bosch Greenstar 30i", notes: "Worcester Bosch Greenstar 30i (2019). Stopcock under the kitchen sink. Parking on drive.", repeatWeeks: 52, dueInDays: 9 },
      { id: 2, name: "Fiona Marsh", phone: "07700 900436", detail: "Vaillant ecoTEC plus 832", notes: "Vaillant ecoTEC plus 832, flat 2. Tenant works nights, so ring before 11am. Key with neighbour at no. 4.", repeatWeeks: 52, dueInDays: -12 },
      { id: 3, name: "Rashid Khan", phone: "07700 900459", detail: "Ideal Logic+ 24", notes: "Landlord with three properties. Ideal Logic+ 24 at the Gillingham house. Needs a certificate for each.", repeatWeeks: 52, dueInDays: 30 },
      { id: 4, name: "Jean Holloway", phone: "07700 900481", detail: "Baxi 600", notes: "Baxi 600. Hard of hearing: knock loudly. Mornings only. Daughter Lisa pays by bank transfer.", repeatWeeks: 52, dueInDays: 3 },
    ],
    appointments: [
      { id: 1, customerId: 4, date: "Thu 10 Dec", time: "09:00", service: "Boiler service" },
      { id: 2, customerId: 1, date: "Mon 14 Dec", time: "14:00", service: "Boiler service" },
      { id: 3, customerId: 3, date: "Tue 15 Dec", time: "10:30", service: "Gas safety certificate" },
    ],
  },
  salon: {
    label: "Hair salon",
    business: "Studio Nine Hair, Maidstone",
    notesLabel: "Notes (colour formula, preferences)",
    detailLabel: "Usual",
    services: [
      { name: "Cut and blow-dry", price: 42 },
      { name: "Colour", price: 68 },
      { name: "Gents cut", price: 22 },
    ],
    reminder:
      "Hi {first}, it's about time for your next {detail} at Studio Nine. We have a few slots coming up. Reply with a day that suits you and we'll book you in.",
    customers: [
      { id: 1, name: "Becky Armstrong", phone: "07700 900512", detail: "root tint", notes: "Root tint 6.3 with 20 vol, 35 minutes. Patch test done 3 October. Likes a quiet appointment.", repeatWeeks: 6, dueInDays: -2 },
      { id: 2, name: "Imogen Clarke", phone: "07700 900534", detail: "balayage", notes: "Balayage, toner 9.1. Allow three hours. Prefers oat milk in her tea.", repeatWeeks: 12, dueInDays: 14 },
      { id: 3, name: "Danielle Wright", phone: "07700 900557", detail: "cut and blow-dry", notes: "Long layers, take 2 inches off. Sensitive scalp, so use the gentle shampoo.", repeatWeeks: 8, dueInDays: 6 },
      { id: 4, name: "Tariq Hussain", phone: "07700 900579", detail: "skin fade", notes: "Skin fade, number 1 on top. Beard trim and line-up. Always books Saturdays.", repeatWeeks: 3, dueInDays: 1 },
    ],
    appointments: [
      { id: 1, customerId: 1, date: "Thu 10 Dec", time: "10:30", service: "Colour" },
      { id: 2, customerId: 4, date: "Sat 12 Dec", time: "09:00", service: "Gents cut" },
      { id: 3, customerId: 3, date: "Tue 15 Dec", time: "15:30", service: "Cut and blow-dry" },
    ],
  },
};

type Store = Record<
  TradeKey,
  {
    customers: Customer[];
    appointments: Appointment[];
    queued: number[];
    reminderText: Record<number, string>;
  }
>;

function makeStore(): Store {
  const entries = (Object.keys(trades) as TradeKey[]).map((k) => [
    k,
    {
      customers: trades[k].customers,
      appointments: trades[k].appointments,
      queued: [] as number[],
      reminderText: {} as Record<number, string>,
    },
  ]);
  return Object.fromEntries(entries) as Store;
}

function dueLabel(days: number) {
  if (days < 0) return `Overdue by ${-days} days`;
  if (days === 0) return "Due today";
  return `Due in ${days} days`;
}

function repeatLabel(weeks: number) {
  return weeks === 52 ? "every year" : `every ${weeks} weeks`;
}

export function MicroCrmDemo() {
  const [trade, setTrade] = useState<TradeKey>("groomer");
  const [store, setStore] = useState<Store>(makeStore);
  const [tab, setTab] = useState<"customers" | "appointments" | "reminders">("customers");
  const [selectedId, setSelectedId] = useState(1);
  const [openReminder, setOpenReminder] = useState<number | null>(null);
  const [newDate, setNewDate] = useState(dates[0]);
  const [newTime, setNewTime] = useState(times[0]);
  const [newService, setNewService] = useState(0);
  const [newName, setNewName] = useState("");
  const [newNotes, setNewNotes] = useState("");

  const cfg = trades[trade];
  const data = store[trade];
  const selected = data.customers.find((c) => c.id === selectedId) ?? data.customers[0];
  const due = data.customers
    .filter((c) => c.dueInDays <= 14)
    .sort((a, b) => a.dueInDays - b.dueInDays);

  function patch(fn: (s: Store[TradeKey]) => Store[TradeKey]) {
    setStore((s) => ({ ...s, [trade]: fn(s[trade]) }));
  }

  function switchTrade(k: TradeKey) {
    setTrade(k);
    setSelectedId(1);
    setOpenReminder(null);
    setNewService(0);
  }

  function addAppointment() {
    patch((s) => ({
      ...s,
      appointments: [
        ...s.appointments,
        {
          id: Math.max(0, ...s.appointments.map((a) => a.id)) + 1,
          customerId: selected.id,
          date: newDate,
          time: newTime,
          service: cfg.services[newService].name,
        },
      ],
    }));
  }

  function addCustomer() {
    const name = newName.trim();
    if (!name) return;
    const id = Math.max(0, ...data.customers.map((c) => c.id)) + 1;
    patch((s) => ({
      ...s,
      customers: [
        ...s.customers,
        {
          id,
          name,
          phone: "07700 900600",
          notes: newNotes.trim(),
          detail: cfg.detailLabel.toLowerCase(),
          repeatWeeks: 6,
          dueInDays: 42,
        },
      ],
    }));
    setSelectedId(id);
    setNewName("");
    setNewNotes("");
  }

  function reminderFor(c: Customer) {
    return (
      data.reminderText[c.id] ??
      cfg.reminder
        .replaceAll("{first}", c.name.split(" ")[0])
        .replaceAll("{detail}", c.detail)
    );
  }

  const apptsSorted = [...data.appointments].sort(
    (a, b) => dates.indexOf(a.date) - dates.indexOf(b.date) || a.time.localeCompare(b.time)
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-700/70">
            Example trade
          </p>
          <div
            role="radiogroup"
            aria-label="Example trade"
            className="mt-1.5 flex flex-wrap gap-1.5"
          >
            {(Object.keys(trades) as TradeKey[]).map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={trade === k}
                onClick={() => switchTrade(k)}
                className={cx(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  trade === k
                    ? "bg-brand-700 text-white"
                    : "bg-white text-brand-800 ring-1 ring-brand-200 hover:bg-brand-50"
                )}
              >
                {trades[k].label}
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-brand-800">
          <span className="font-semibold">{cfg.business}</span> (sample data)
        </p>
      </div>

      <Tabs
        label="CRM sections"
        value={tab}
        onChange={setTab}
        tabs={[
          { value: "customers", label: "Customers", count: data.customers.length },
          { value: "appointments", label: "Appointments", count: data.appointments.length },
          { value: "reminders", label: "Repeat reminders", count: due.length },
        ]}
      />

      {tab === "customers" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <Card className="!p-0">
              <ul className="divide-y divide-brand-100">
                {data.customers.map((c) => (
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
                        <span className="block text-sm font-semibold text-brand-950">{c.name}</span>
                        <span className="block text-xs text-brand-700/70">{c.phone}</span>
                      </span>
                      <Pill tone={c.dueInDays < 0 ? "red" : c.dueInDays <= 14 ? "amber" : "neutral"}>
                        {dueLabel(c.dueInDays)}
                      </Pill>
                    </button>
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <CardTitle>Add a customer</CardTitle>
              <div className="space-y-2">
                <label htmlFor="new-name" className="sr-only">
                  Customer name
                </label>
                <input
                  id="new-name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Customer name"
                  className="w-full rounded-lg border border-brand-200 px-3 py-2 text-base outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 sm:text-sm"
                />
                <label htmlFor="new-notes" className="sr-only">
                  {cfg.notesLabel}
                </label>
                <textarea
                  id="new-notes"
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder={cfg.notesLabel}
                  className={textareaClass}
                />
                <Btn onClick={addCustomer} disabled={!newName.trim()}>
                  Add customer
                </Btn>
              </div>
            </Card>
          </div>

          <Card>
            <CardTitle hint={selected.phone}>{selected.name}</CardTitle>
            <p className="text-sm text-brand-800">
              Repeat booking {repeatLabel(selected.repeatWeeks)}.{" "}
              <span className="font-semibold">{dueLabel(selected.dueInDays)}.</span>
            </p>

            <label
              htmlFor="customer-notes"
              className="mt-4 block text-xs font-semibold uppercase tracking-wide text-brand-700"
            >
              {cfg.notesLabel}
            </label>
            <textarea
              id="customer-notes"
              rows={4}
              value={selected.notes}
              onChange={(e) =>
                patch((s) => ({
                  ...s,
                  customers: s.customers.map((c) =>
                    c.id === selected.id ? { ...c, notes: e.target.value } : c
                  ),
                }))
              }
              className={cx(textareaClass, "mt-1.5")}
            />
            <p className="mt-1 text-xs text-brand-700/70">
              Edits are kept while you switch between trades.
            </p>

            <h4 className="mt-5 text-xs font-semibold uppercase tracking-wide text-brand-700">
              Upcoming appointments
            </h4>
            <ul className="mt-2 space-y-1.5">
              {apptsSorted.filter((a) => a.customerId === selected.id).map((a) => (
                <li key={a.id} className="rounded-lg bg-sand-50 px-3 py-2 text-sm text-brand-900">
                  {a.date}, {a.time}: {a.service}
                </li>
              ))}
              {!apptsSorted.some((a) => a.customerId === selected.id) && (
                <li className="text-sm text-brand-700/70">Nothing booked yet.</li>
              )}
            </ul>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              <label className="text-xs font-medium text-brand-800">
                Day
                <select
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-brand-200 bg-white px-2 py-2 text-base sm:text-sm"
                >
                  {dates.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-medium text-brand-800">
                Time
                <select
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-brand-200 bg-white px-2 py-2 text-base sm:text-sm"
                >
                  {times.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-medium text-brand-800">
                Service
                <select
                  value={newService}
                  onChange={(e) => setNewService(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-brand-200 bg-white px-2 py-2 text-base sm:text-sm"
                >
                  {cfg.services.map((s, i) => (
                    <option key={s.name} value={i}>
                      {s.name} ({gbp(s.price)})
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="mt-3">
              <Btn onClick={addAppointment}>Add appointment</Btn>
            </div>
          </Card>
        </div>
      )}

      {tab === "appointments" && (
        <Card className="!p-0">
          <p className="border-b border-brand-100 px-4 py-3 text-xs text-brand-700/80">
            Upcoming appointments
          </p>
          <ul className="divide-y divide-brand-100">
            {apptsSorted.map((a) => {
              const c = data.customers.find((x) => x.id === a.customerId);
              const price = cfg.services.find((s) => s.name === a.service)?.price ?? 0;
              return (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-brand-950">
                      {a.date}, {a.time}
                    </p>
                    <p className="text-sm text-brand-800">
                      {c?.name}: {a.service}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-brand-950">{gbp(price)}</span>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      {tab === "reminders" && (
        <div className="space-y-4">
          <p className="text-sm text-brand-800">
            Customers who are due, or nearly due, a repeat booking. Preview the
            message, edit it, then queue it. Nothing is actually sent.
          </p>
          <Card className="!p-0">
            <ul className="divide-y divide-brand-100">
              {due.map((c) => {
                const queued = data.queued.includes(c.id);
                const isOpen = openReminder === c.id;
                return (
                  <li key={c.id} className="px-4 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-brand-950">{c.name}</p>
                        <p className="text-xs text-brand-700/70">
                          Repeats {repeatLabel(c.repeatWeeks)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Pill tone={c.dueInDays < 0 ? "red" : "amber"}>{dueLabel(c.dueInDays)}</Pill>
                        {queued ? (
                          <Pill tone="green">Reminder queued (demo)</Pill>
                        ) : (
                          <Btn variant="outline" onClick={() => setOpenReminder(isOpen ? null : c.id)}>
                            {isOpen ? "Close" : "Preview reminder"}
                          </Btn>
                        )}
                      </div>
                    </div>
                    {isOpen && !queued && (
                      <div className="mt-3 rounded-lg bg-sand-50 p-3">
                        <label htmlFor={`rem-${c.id}`} className="sr-only">
                          Reminder text for {c.name}
                        </label>
                        <textarea
                          id={`rem-${c.id}`}
                          rows={3}
                          value={reminderFor(c)}
                          onChange={(e) =>
                            patch((s) => ({
                              ...s,
                              reminderText: { ...s.reminderText, [c.id]: e.target.value },
                            }))
                          }
                          className={textareaClass}
                        />
                        <div className="mt-2">
                          <Btn
                            onClick={() => {
                              patch((s) => ({ ...s, queued: [...s.queued, c.id] }));
                              setOpenReminder(null);
                            }}
                          >
                            Queue reminder
                          </Btn>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
              {due.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-brand-700/70">
                  Nobody is due a reminder.
                </li>
              )}
            </ul>
          </Card>
        </div>
      )}
    </div>
  );
}
