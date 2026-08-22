import { brandsWeWorkWith } from "@/lib/site-data";

export function BrandStrip() {
  return (
    <div className="border-y border-brand-100 bg-sand-50">
      <div className="container-page py-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-brand-600">
          Brands in our fleet
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {brandsWeWorkWith.map((brand) => (
            <span
              key={brand}
              className="text-lg font-bold tracking-tight text-brand-900/70"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
