import type { Metadata } from "next";
import { preOwnedHighlights } from "@/lib/site-data";
import { PageHero, CTABand, SectionHeading } from "@/components/ui";
import { VehicleCategoryCard } from "@/components/VehicleCategoryCard";

export const metadata: Metadata = {
  title: "Pre-Owned Vehicles",
  description:
    "Quality pre-owned vans and vehicles, inspected and ready to work, from Future Avenue in Kent.",
};

const checks = [
  "Multi-point mechanical inspection",
  "Serviced before handover",
  "Clear history and mileage",
  "Honest condition report — no surprises",
];

export default function PreOwnedPage() {
  return (
    <>
      <PageHero
        eyebrow="Pre-Owned"
        title="The power of buying pre-owned"
        description="A practical, lower-cost route into a reliable vehicle — every one inspected before it goes back out on the road."
      />

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2">
            {preOwnedHighlights.map((category) => (
              <VehicleCategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-start">
          <SectionHeading
            eyebrow="What to expect"
            title="Checked, not just cleaned"
            description="We'd rather you knew exactly what you're buying. Every pre-owned vehicle goes through the same process before it's offered for sale."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {checks.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-brand-100 bg-white p-4 text-sm font-medium text-brand-900"
              >
                <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-400 text-[11px] text-brand-950">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABand
        title="Come and drive away today"
        description="Pop in and see the current pre-owned stock, or tell us what you're after and we'll keep an eye out."
        primaryHref="/contact"
        primaryLabel="Ask About Stock"
        secondaryHref="/financing"
        secondaryLabel="Explore Financing"
      />
    </>
  );
}
