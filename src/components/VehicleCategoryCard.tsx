import type { VehicleCategory } from "@/lib/site-data";
import { VanIcon } from "./VanIcon";

export function VehicleCategoryCard({
  category,
}: {
  category: VehicleCategory;
}) {
  return (
    <div className="group flex flex-col rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-100">
        <VanIcon className="h-8 w-8" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-brand-950">
        {category.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-700/80">
        {category.blurb}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {category.examples.map((ex) => (
          <span
            key={ex}
            className="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium text-brand-800"
          >
            {ex}
          </span>
        ))}
      </div>
    </div>
  );
}
