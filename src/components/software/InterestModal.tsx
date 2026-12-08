"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  consentText,
  expectedPrice,
  priceBands,
  softwareTools,
  tradeSuggestions,
  type ToolSlug,
} from "@/lib/software-data";
import { site } from "@/lib/site-data";

type InterestContextValue = {
  open: (slug?: ToolSlug) => void;
};

const InterestContext = createContext<InterestContextValue | null>(null);

export function useInterest() {
  const ctx = useContext(InterestContext);
  if (!ctx) throw new Error("useInterest must be used inside InterestProvider");
  return ctx;
}

type Errors = Record<string, string>;

const inputClass =
  "mt-1.5 w-full rounded-lg border border-brand-200 bg-white px-3.5 py-2.5 text-base text-brand-950 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 sm:text-sm";

export function InterestProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [selected, setSelected] = useState<ToolSlug[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const open = useCallback((slug?: ToolSlug) => {
    setSelected(slug ? [slug] : []);
    setErrors({});
    setDone(false);
    setFormKey((k) => k + 1);
    dialogRef.current?.showModal();
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClick = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.addEventListener("click", onClick);
    return () => dialog.removeEventListener("click", onClick);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  function toggleTool(slug: ToolSlug) {
    setSelected((cur) =>
      cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      businessName: String(fd.get("businessName") ?? ""),
      trade: String(fd.get("trade") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      tools: selected,
      priceBand: String(fd.get("priceBand") ?? ""),
      consent: fd.get("consent") === "on",
      companyWebsite: String(fd.get("companyWebsite") ?? ""),
    };

    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/software/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        errors?: Errors;
        error?: string;
      };
      if (res.ok && data.ok) {
        setDone(true);
        formRef.current?.reset();
      } else if (data.errors) {
        setErrors(data.errors);
      } else {
        setErrors({
          form: data.error ?? "Something went wrong. Please try again.",
        });
      }
    } catch {
      setErrors({
        form: "We couldn't reach the server. Check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <InterestContext.Provider value={value}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="interest-title"
        className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto rounded-2xl border border-brand-100 bg-white p-0 text-brand-950 shadow-2xl backdrop:bg-brand-950/60"
      >
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="interest-title" className="text-xl font-bold text-brand-950">
                {done ? "Thank you" : "I want this"}
              </h2>
              {!done && (
                <p className="mt-1 text-sm text-brand-700/80">
                  These tools are not built yet. Tell us which you would use and
                  we will build the most wanted first.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-m-1 rounded-full p-2 text-brand-800 hover:bg-brand-50"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {done ? (
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-brand-800">
              <p className="rounded-lg bg-brand-50 p-4" role="status">
                Your interest has been saved. We will be in touch if and when we
                build the tools you picked. Nothing has been sold and you have
                not been charged anything.
              </p>
              <button
                type="button"
                onClick={close}
                className="inline-flex items-center justify-center rounded-full bg-brand-400 px-6 py-3 text-sm font-semibold text-brand-950 hover:bg-brand-300"
              >
                Back to the demos
              </button>
            </div>
          ) : (
            <form
              key={formKey}
              ref={formRef}
              onSubmit={onSubmit}
              noValidate
              className="mt-5 grid gap-4"
            >
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
              >
                <label htmlFor="companyWebsite">Leave this field empty</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <Field id="name" label="Your name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  required
                  className={inputClass}
                  aria-invalid={!!errors.name}
                />
              </Field>
              <Field id="businessName" label="Business name" error={errors.businessName}>
                <input
                  id="businessName"
                  name="businessName"
                  type="text"
                  autoComplete="organization"
                  maxLength={120}
                  required
                  className={inputClass}
                  aria-invalid={!!errors.businessName}
                />
              </Field>
              <Field id="trade" label="Your trade" error={errors.trade}>
                <input
                  id="trade"
                  name="trade"
                  type="text"
                  list="trade-options"
                  placeholder="For example: plumber, hair salon"
                  maxLength={80}
                  required
                  className={inputClass}
                  aria-invalid={!!errors.trade}
                />
                <datalist id="trade-options">
                  {tradeSuggestions.map((t) => (
                    <option key={t} value={t} />
                  ))}
                </datalist>
              </Field>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field id="email" label="Email" error={errors.email}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    className={inputClass}
                    aria-invalid={!!errors.email}
                  />
                </Field>
                <Field id="phone" label="Phone (optional)" error={errors.phone}>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={20}
                    className={inputClass}
                    aria-invalid={!!errors.phone}
                  />
                </Field>
              </div>

              <fieldset>
                <legend className="text-sm font-medium text-brand-900">
                  Which tools would you want?
                </legend>
                <div className="mt-2 grid gap-2">
                  {softwareTools.map((tool) => (
                    <label
                      key={tool.slug}
                      className="flex cursor-pointer items-start gap-3 rounded-lg border border-brand-100 px-3 py-2.5 text-sm has-[:checked]:border-brand-400 has-[:checked]:bg-brand-50"
                    >
                      <input
                        type="checkbox"
                        checked={selected.includes(tool.slug)}
                        onChange={() => toggleTool(tool.slug)}
                        className="mt-0.5 h-4 w-4 accent-brand-600"
                      />
                      <span>
                        <span className="font-medium text-brand-950">
                          {tool.name}
                        </span>{" "}
                        <span className="text-brand-700/70">
                          ({expectedPrice(tool)})
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
                <FieldError message={errors.tools} />
              </fieldset>

              <fieldset>
                <legend className="text-sm font-medium text-brand-900">
                  What would you pay per month for the tool or tools you picked?
                </legend>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {priceBands.map((band) => (
                    <label
                      key={band.value}
                      className="flex cursor-pointer items-center justify-center rounded-lg border border-brand-200 px-3 py-2.5 text-sm font-medium text-brand-900 has-[:checked]:border-brand-600 has-[:checked]:bg-brand-600 has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-300"
                    >
                      <input
                        type="radio"
                        name="priceBand"
                        value={band.value}
                        className="sr-only"
                      />
                      {band.label}
                    </label>
                  ))}
                </div>
                <FieldError message={errors.priceBand} />
              </fieldset>

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm text-brand-900">
                  <input
                    type="checkbox"
                    name="consent"
                    className="mt-0.5 h-4 w-4 accent-brand-600"
                  />
                  <span>{consentText}</span>
                </label>
                <FieldError message={errors.consent} />
              </div>

              <p className="rounded-lg bg-sand-50 p-3 text-xs leading-relaxed text-brand-800">
                <strong>Privacy:</strong> {site.name} will use these details only
                to gauge demand for this software and to contact you about it,
                based on your consent. We store them securely with our hosting
                and database providers and do not sell them. You can withdraw
                consent, or ask to see or delete your details, at any time by
                emailing{" "}
                <a href={`mailto:${site.email}`} className="font-medium underline">
                  {site.email}
                </a>
                . You also have the right to complain to the Information
                Commissioner&rsquo;s Office (ico.org.uk).
              </p>

              {errors.form && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 p-3 text-sm text-red-800"
                >
                  {errors.form}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-full bg-brand-400 px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:bg-brand-300 disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Register my interest"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </InterestContext.Provider>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-sm text-red-700">
      {message}
    </p>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-brand-900">
        {label}
      </label>
      {children}
      <FieldError message={error} />
    </div>
  );
}

export function WantButton({
  slug,
  className,
  children = "I want this",
}: {
  slug?: ToolSlug;
  className?: string;
  children?: ReactNode;
}) {
  const { open } = useInterest();
  return (
    <button
      type="button"
      onClick={() => open(slug)}
      className={
        className ??
        "inline-flex items-center justify-center rounded-full bg-brand-400 px-5 py-2.5 text-sm font-semibold text-brand-950 shadow-sm transition-colors hover:bg-brand-300"
      }
    >
      {children}
    </button>
  );
}
