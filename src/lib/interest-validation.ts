import {
  consentText,
  priceBandValues,
  toolSlugs,
  type PriceBand,
  type ToolSlug,
} from "@/lib/software-data";

export type InterestInput = {
  name: string;
  businessName: string;
  trade: string;
  email: string;
  phone: string | null;
  tools: ToolSlug[];
  priceBand: PriceBand;
  consent: true;
};

export type FieldErrors = Partial<Record<keyof InterestInput | "form", string>>;

export type ValidationResult =
  | { ok: true; value: InterestInput; honeypot: boolean }
  | { ok: false; errors: FieldErrors };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+()\-\s]{7,20}$/;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max + 1);
}

export function validateInterest(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null) {
    return { ok: false, errors: { form: "Invalid request." } };
  }
  const raw = body as Record<string, unknown>;
  const errors: FieldErrors = {};

  const honeypot =
    typeof raw.companyWebsite === "string" && raw.companyWebsite.trim() !== "";

  const name = clean(raw.name, 100);
  if (!name) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Name is too long.";

  const businessName = clean(raw.businessName, 120);
  if (!businessName) errors.businessName = "Please enter your business name.";
  else if (businessName.length > 120)
    errors.businessName = "Business name is too long.";

  const trade = clean(raw.trade, 80);
  if (!trade) errors.trade = "Please tell us your trade.";
  else if (trade.length > 80) errors.trade = "Trade is too long.";

  const email = clean(raw.email, 254).toLowerCase();
  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > 254 || !EMAIL_RE.test(email))
    errors.email = "Please enter a valid email address.";

  const phoneRaw = clean(raw.phone, 20);
  let phone: string | null = null;
  if (phoneRaw) {
    if (!PHONE_RE.test(phoneRaw) || phoneRaw.replace(/\D/g, "").length < 10)
      errors.phone = "Please enter a valid phone number, or leave it blank.";
    else phone = phoneRaw;
  }

  const toolsRaw = Array.isArray(raw.tools) ? raw.tools : [];
  const tools = Array.from(
    new Set(
      toolsRaw.filter((t): t is ToolSlug =>
        toolSlugs.includes(t as ToolSlug)
      )
    )
  );
  if (tools.length === 0) errors.tools = "Please choose at least one tool.";

  const priceBand = priceBandValues.find((p) => p === raw.priceBand);
  if (!priceBand) errors.priceBand = "Please choose what you would pay.";

  if (raw.consent !== true)
    errors.consent = `Please tick the box to confirm: "${consentText}".`;

  if (Object.keys(errors).length > 0 || !priceBand) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    honeypot,
    value: {
      name,
      businessName,
      trade,
      email,
      phone,
      tools,
      priceBand,
      consent: true,
    },
  };
}
