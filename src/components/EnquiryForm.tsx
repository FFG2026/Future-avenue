"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site-data";

export function EnquiryForm({ heading = "Send an enquiry" }: { heading?: string }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const phone = String(form.get("phone") ?? "");
    const message = String(form.get("message") ?? "");

    const subject = encodeURIComponent(`Enquiry from ${name || "website"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\n\n${message}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-brand-100 bg-white p-6 sm:p-8"
    >
      <h3 className="text-lg font-semibold text-brand-950">{heading}</h3>
      <p className="mt-1 text-sm text-brand-700/80">
        Fill in your details and we&rsquo;ll come back to you as soon as we can.
      </p>

      <div className="mt-6 grid gap-4">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-brand-900">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-1.5 w-full rounded-lg border border-brand-200 px-3.5 py-2.5 text-sm text-brand-950 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-medium text-brand-900">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="mt-1.5 w-full rounded-lg border border-brand-200 px-3.5 py-2.5 text-sm text-brand-950 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
        <div>
          <label htmlFor="message" className="text-sm font-medium text-brand-900">
            What are you looking for?
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            className="mt-1.5 w-full rounded-lg border border-brand-200 px-3.5 py-2.5 text-sm text-brand-950 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand-400 px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:bg-brand-300 sm:w-auto"
      >
        Send Enquiry
      </button>

      {submitted && (
        <p className="mt-4 text-sm text-brand-600">
          Opening your email app with this enquiry — if it doesn&rsquo;t open,
          email us directly at{" "}
          <a href={`mailto:${site.email}`} className="font-medium underline">
            {site.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
