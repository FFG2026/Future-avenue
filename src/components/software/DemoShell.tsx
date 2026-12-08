import Link from "next/link";
import type { ReactNode } from "react";
import { WantButton } from "@/components/software/InterestModal";
import { ToolIcon } from "@/components/software/ToolIcon";
import {
  expectedPrice,
  softwareTools,
  type SoftwareTool,
} from "@/lib/software-data";

export function DemoShell({
  tool,
  children,
}: {
  tool: SoftwareTool;
  children: ReactNode;
}) {
  const others = softwareTools.filter((t) => t.slug !== tool.slug);

  return (
    <>
      <section className="bg-brand-900 py-10 sm:py-14">
        <div className="container-page">
          <Link
            href="/software"
            className="text-sm font-semibold text-brand-200 hover:text-white"
          >
            &larr; All software
          </Link>
          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
                  <ToolIcon icon={tool.icon} className="h-3.5 w-3.5" />
                  Demo, sample data
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-100">
                  Coming soon
                </span>
              </div>
              <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {tool.name}
              </h1>
              <p className="mt-3 text-lg leading-relaxed text-brand-200">
                {tool.demoIntro}
              </p>
            </div>
            <div className="flex flex-col items-start gap-3">
              <p className="text-sm text-brand-200">
                Expected price:{" "}
                <span className="text-lg font-bold text-white">
                  {expectedPrice(tool)}
                </span>
              </p>
              <WantButton slug={tool.slug} />
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-amber-200 bg-amber-50">
        <p className="container-page py-2.5 text-sm text-amber-900">
          <strong>Demo, sample data.</strong> Every name, number and amount here
          is made up. Nothing is sent, saved or connected to a real account, and
          no third-party services are used.
        </p>
      </div>

      <section className="bg-sand-50 py-8 sm:py-12">
        <div className="container-page">{children}</div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-page">
          <div className="rounded-2xl bg-brand-900 p-6 sm:p-10">
            <h2 className="text-balance text-2xl font-bold text-white sm:text-3xl">
              Would you use this?
            </h2>
            <p className="mt-2 max-w-xl text-brand-200">
              This tool is not built yet. If you would use it, tell us. Prices
              are indicative only and you will not be charged.
            </p>
            <div className="mt-5">
              <WantButton slug={tool.slug} />
            </div>
          </div>

          <h2 className="mt-12 text-lg font-bold text-brand-950">
            Try the other demos
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/software/${t.slug}`}
                  className="flex h-full items-center gap-3 rounded-xl border border-brand-100 bg-white p-4 transition-colors hover:bg-brand-50"
                >
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                    <ToolIcon icon={t.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-brand-950">
                      {t.name}
                    </span>
                    <span className="block text-xs text-brand-700/70">
                      {expectedPrice(t)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
