import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";
import {
  listInterest,
  storageStatus,
  type InterestRow,
} from "@/lib/interest-store";
import { priceBands, softwareTools } from "@/lib/software-data";
import { loginAction, logoutAction } from "./actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Software interest (admin)",
  robots: { index: false, follow: false },
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/London",
});

export default async function SoftwareAdminPage({
  searchParams,
}: PageProps<"/software/admin">) {
  const { error } = await searchParams;

  if (!adminConfigured()) {
    return (
      <Shell>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
          The admin page is switched off because the{" "}
          <code className="font-mono">SOFTWARE_ADMIN_PASSWORD</code> environment
          variable is not set.
        </div>
      </Shell>
    );
  }

  if (!(await isAdmin())) {
    return (
      <Shell>
        <form
          action={loginAction}
          className="max-w-sm rounded-2xl border border-brand-100 bg-white p-6"
        >
          <label htmlFor="password" className="text-sm font-medium text-brand-900">
            Admin password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="mt-1.5 w-full rounded-lg border border-brand-200 px-3.5 py-2.5 text-base outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 sm:text-sm"
          />
          {error && (
            <p role="alert" className="mt-3 text-sm text-red-700">
              {error === "rate"
                ? "Too many attempts. Please wait a few minutes."
                : "That password wasn't right."}
            </p>
          )}
          <button
            type="submit"
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-brand-400 px-6 py-3 text-sm font-semibold text-brand-950 hover:bg-brand-300"
          >
            Sign in
          </button>
        </form>
      </Shell>
    );
  }

  let rows: InterestRow[] = [];
  let loadError = false;
  try {
    rows = await listInterest();
  } catch (e) {
    console.error("software admin load failed", e);
    loadError = true;
  }

  const perTool = softwareTools.map((t) => ({
    tool: t,
    count: rows.filter((r) => r.tools.includes(t.slug)).length,
  }));
  const maxCount = Math.max(1, ...perTool.map((p) => p.count));
  const sortedTools = [...perTool].sort((a, b) => b.count - a.count);
  const toolName = (slug: string) =>
    softwareTools.find((t) => t.slug === slug)?.name ?? slug;
  const bandLabel = (v: string) => priceBands.find((p) => p.value === v)?.label ?? v;

  return (
    <Shell
      actions={
        <form action={logoutAction}>
          <button
            type="submit"
            className="rounded-full border border-brand-300 px-4 py-2 text-sm font-semibold text-brand-800 hover:bg-brand-50"
          >
            Sign out
          </button>
        </form>
      }
    >
      {storageStatus() === "dev-file" && (
        <p className="mb-6 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          Local development: submissions are stored in a local file because
          Supabase is not configured.
        </p>
      )}
      {loadError ? (
        <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
          Couldn&rsquo;t load submissions. Check the Supabase environment
          variables and that the <code className="font-mono">software_interest</code>{" "}
          table exists.
        </p>
      ) : (
        <>
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <section className="rounded-2xl border border-brand-100 bg-white p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-brand-900">
                Interest per tool
              </h2>
              <p className="mt-1 text-xs text-brand-700/70">
                {rows.length} {rows.length === 1 ? "submission" : "submissions"}.
                A person can pick several tools.
              </p>
              <ul className="mt-4 space-y-3">
                {sortedTools.map(({ tool, count }) => (
                  <li key={tool.slug}>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-brand-950">{tool.name}</span>
                      <span className="font-bold text-brand-950">{count}</span>
                    </div>
                    <div className="mt-1 h-2 rounded-full bg-brand-100">
                      <div
                        className="h-2 rounded-full bg-brand-500"
                        style={{ width: `${(count / maxCount) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-brand-100 bg-white p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-brand-900">
                What they would pay per month
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {priceBands.map((p) => (
                  <li key={p.value} className="flex justify-between">
                    <span className="text-brand-900">{p.label}</span>
                    <span className="font-bold text-brand-950">
                      {rows.filter((r) => r.price_band === p.value).length}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mt-8">
            <h2 className="text-lg font-bold text-brand-950">Submissions</h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-brand-100 bg-white">
              <table className="w-full min-w-[56rem] text-left text-sm">
                <thead className="bg-sand-50 text-xs uppercase tracking-wide text-brand-700">
                  <tr>
                    <th className="px-4 py-3">Received</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Business</th>
                    <th className="px-4 py-3">Trade</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Tools</th>
                    <th className="px-4 py-3">Would pay</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-100 align-top">
                  {rows.map((r) => (
                    <tr key={r.id}>
                      <td className="whitespace-nowrap px-4 py-3 text-brand-800">
                        {dateFormat.format(new Date(r.created_at))}
                      </td>
                      <td className="px-4 py-3 font-medium text-brand-950">{r.name}</td>
                      <td className="px-4 py-3">{r.business_name}</td>
                      <td className="px-4 py-3">{r.trade}</td>
                      <td className="px-4 py-3">
                        <a href={`mailto:${r.email}`} className="underline">
                          {r.email}
                        </a>
                        {r.phone && <div className="text-brand-700/80">{r.phone}</div>}
                      </td>
                      <td className="px-4 py-3">{r.tools.map(toolName).join(", ")}</td>
                      <td className="whitespace-nowrap px-4 py-3">{bandLabel(r.price_band)}</td>
                    </tr>
                  ))}
                  {rows.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center text-brand-700/70">
                        No submissions yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </Shell>
  );
}

function Shell({
  children,
  actions,
}: {
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow="Admin"
        title="Software interest"
        description="Who wants which tool, and what they would pay. Private page."
      />
      <section className="py-12">
        <div className="container-page">
          {actions && <div className="mb-6 flex justify-end">{actions}</div>}
          {children}
        </div>
      </section>
    </>
  );
}
