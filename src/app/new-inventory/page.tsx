import type { Metadata } from "next";
import { newVehicleCategories } from "@/lib/site-data";
import { PageHero, CTABand } from "@/components/ui";
import { VehicleCategoryCard } from "@/components/VehicleCategoryCard";
import { BrandStrip } from "@/components/BrandStrip";

export const metadata: Metadata = {
  title: "New Inventory",
  description:
    "Browse the categories of new vans and vehicles available to hire from Future Avenue in Kent.",
};

export default function NewInventoryPage() {
  return (
    <>
      <PageHero
        eyebrow="New Inventory"
        title="A vehicle for every job on the road"
        description="Come and see the fleet in person — new vans and vehicles across every size, ready to drive away."
      />
      <BrandStrip />
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newVehicleCategories.map((category) => (
              <VehicleCategoryCard key={category.slug} category={category} />
            ))}
          </div>
          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-brand-700/80">
            Stock changes regularly. Get in touch and we&rsquo;ll confirm exactly
            what&rsquo;s available to view or drive away today.
          </p>
        </div>
      </section>
      <CTABand
        title="Don't see what you need?"
        description="Let us know the job and we'll help match you to the right vehicle."
        primaryHref="/contact"
        primaryLabel="Ask About Stock"
        secondaryHref="/financing"
        secondaryLabel="Explore Financing"
      />
    </>
  );
}
