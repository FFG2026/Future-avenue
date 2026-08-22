import {
  newVehicleCategories,
  preOwnedHighlights,
  site,
  whyChooseUs,
} from "@/lib/site-data";
import { BrandStrip } from "@/components/BrandStrip";
import { VehicleCategoryCard } from "@/components/VehicleCategoryCard";
import { CTABand, Eyebrow, OutlineButton, PrimaryButton, SecondaryButton, SectionHeading } from "@/components/ui";
import { LeafBadgeIcon } from "@/components/VanIcon";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-950">
        {/* Desktop: full-bleed van photo on the right, blended into the green */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[64%] lg:block">
          <img
            src="/hero-van.webp"
            alt="Future Avenue branded van on the road"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--brand-950) 0%, rgba(15,35,19,0.88) 14%, rgba(15,35,19,0.4) 32%, transparent 58%)",
            }}
          />
        </div>

        {/* Mobile/tablet: van photo stacked above the text, fading into the green */}
        <div className="relative lg:hidden">
          <img
            src="/hero-van.webp"
            alt="Future Avenue branded van on the road"
            className="h-56 w-full object-cover sm:h-80"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, transparent 35%, var(--brand-950) 100%)",
            }}
          />
        </div>

        <div className="container-page relative py-10 sm:py-14 lg:py-32">
          <div className="max-w-xl">
            <Eyebrow>Van &amp; Vehicle Hire in Kent</Eyebrow>
            <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-brand-200">
              {site.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton href="/new-inventory">View Inventory</PrimaryButton>
              <SecondaryButton href="/contact">Get in Touch</SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      <BrandStrip />

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why Future Avenue"
            title="Hire made simple, from booking to drop-off"
            description="A local, hands-on team backing every vehicle we put on the road."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-brand-100 bg-white p-6"
              >
                <LeafBadgeIcon className="h-8 w-8 text-brand-500" />
                <h3 className="mt-4 font-semibold text-brand-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-700/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-20 sm:py-24">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="New Inventory"
              title="A fleet built for every job"
              description="From nimble runabouts to full-size panel vans, sourced from the brands that keep Kent's businesses moving."
            />
            <OutlineButton href="/new-inventory">
              See all new inventory
            </OutlineButton>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newVehicleCategories.map((category) => (
              <VehicleCategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Pre-Owned"
              title="Quality used vans, ready to work"
              description="Every pre-owned vehicle is inspected before it goes back out on the road — a practical way into reliable transport without the wait for new stock."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {preOwnedHighlights.flatMap((c) => c.examples).map((ex) => (
                <span
                  key={ex}
                  className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800"
                >
                  {ex}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <OutlineButton href="/pre-owned">
                Browse pre-owned vehicles
              </OutlineButton>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {preOwnedHighlights.map((category) => (
              <VehicleCategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-800 py-20 text-white sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <Eyebrow>Financing</Eyebrow>
            <h2 className="mt-4 max-w-xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Straightforward finance to get you moving
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-brand-100">
              Tell us what you need and we&rsquo;ll talk you through the options —
              no jargon, no pressure, just a plan that fits your business.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton href="/financing">Explore Financing</PrimaryButton>
          </div>
        </div>
      </section>

      <CTABand
        title="Ready to get on the road?"
        description="Tell us what you're looking for and we'll help you find the right vehicle."
        primaryHref="/contact"
        primaryLabel="Contact Us"
        secondaryHref="/new-inventory"
        secondaryLabel="View Inventory"
      />
    </>
  );
}
