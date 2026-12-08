import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading } from "@/components/ui";
import { ToolIcon } from "@/components/software/ToolIcon";
import { WantButton } from "@/components/software/InterestModal";
import { expectedPrice, softwareTools } from "@/lib/software-data";

export const metadata: Metadata = {
  title: "Software for small businesses (coming soon)",
  description:
    "Six simple, low-cost tools for UK small businesses. Coming soon: try the demo and tell us if you want it.",
};

export default function SoftwarePage() {
  return (
    <>
      <PageHero
        eyebrow="Software - coming soon"
        title="Simple software for small businesses"
        description="Six small, low-cost tools for UK local traders. None are built yet. Try the demo of each and tell us which ones you would actually want."
      />

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Try before we build"
            title="Which of these would help you?"
            description="Every demo uses made-up sample data and runs in your browser. Nothing is sent, saved or connected. We will build the ones people ask for."
          />

          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {softwareTools.map((tool) => (
              <li
                key={tool.slug}
                className="flex flex-col rounded-2xl border border-brand-100 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <ToolIcon icon={tool.icon} />
                  </span>
                  <span className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800">
                    Coming soon
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-brand-950">
                  {tool.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-800">
                  {tool.pitch}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-brand-700/80">
                  <span className="font-semibold text-brand-900">Who it&rsquo;s for: </span>
                  {tool.audience}
                </p>

                <p className="mt-4 text-sm text-brand-700/80">
                  Expected price:{" "}
                  <span className="text-base font-bold text-brand-950">
                    {expectedPrice(tool)}
                  </span>
                </p>

                <div className="mt-auto flex flex-wrap gap-3 pt-5">
                  <Link
                    href={`/software/${tool.slug}`}
                    className="inline-flex items-center justify-center rounded-full border border-brand-300 px-5 py-2.5 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-50"
                  >
                    Try the demo
                  </Link>
                  <WantButton slug={tool.slug} />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl border border-brand-100 bg-sand-50 p-6 text-sm leading-relaxed text-brand-800">
            <p>
              <strong>Please note:</strong> these tools do not exist yet. Prices
              are indicative only and may change. Clicking &ldquo;I want
              this&rdquo; does not commit you to anything and you will not be
              charged. It simply tells us what to build first.
            </p>
            <div className="mt-4">
              <WantButton>Tell us what you&rsquo;d want</WantButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
