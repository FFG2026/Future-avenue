import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Financing",
  description:
    "Simple, straightforward vehicle finance from Future Avenue — tell us what you need and we'll talk you through the options.",
};

const steps = [
  {
    title: "Tell us what you need",
    description:
      "A quick chat or a form — let us know the vehicle and how you'd like to fund it.",
  },
  {
    title: "We talk you through the options",
    description:
      "No jargon. We'll explain what's available and answer every question before you commit to anything.",
  },
  {
    title: "Drive away",
    description:
      "Once you're happy, we handle the paperwork and get you on the road.",
  },
];

export default function FinancingPage() {
  return (
    <>
      <PageHero
        eyebrow="Financing"
        title="Vehicle finance, made simple"
        description="We keep the process short and the explanations plain — fill in the form and we'll do the rest."
      />

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <ol className="space-y-8">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-brand-900 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-brand-950">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-brand-700/80">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 rounded-2xl border border-brand-100 bg-sand-50 p-6">
              <p className="text-sm leading-relaxed text-brand-800">
                Rates and terms depend on the vehicle and your circumstances,
                so we don&rsquo;t quote a single headline figure online — get in
                touch and we&rsquo;ll give you real numbers, not guesswork.
              </p>
            </div>
          </div>

          <EnquiryForm heading="Get a finance quote" />
        </div>
      </section>
    </>
  );
}
