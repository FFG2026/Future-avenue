import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoShell } from "@/components/software/DemoShell";
import { EnquiryWatchdogDemo } from "@/components/software/demos/EnquiryWatchdogDemo";
import { InvoiceNudgerDemo } from "@/components/software/demos/InvoiceNudgerDemo";
import { ReviewReportDemo } from "@/components/software/demos/ReviewReportDemo";
import { MissedCallDemo } from "@/components/software/demos/MissedCallDemo";
import { MicroCrmDemo } from "@/components/software/demos/MicroCrmDemo";
import { MondayEmailDemo } from "@/components/software/demos/MondayEmailDemo";
import { getTool, softwareTools, type ToolSlug } from "@/lib/software-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return softwareTools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/software/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  return {
    title: `${tool.name} demo (sample data)`,
    description: `${tool.pitch} Coming soon: try the demo and tell us if you want it.`,
  };
}

const demos: Record<ToolSlug, () => React.JSX.Element> = {
  "enquiry-watchdog": () => <EnquiryWatchdogDemo />,
  "invoice-nudger": () => <InvoiceNudgerDemo />,
  "review-report": () => <ReviewReportDemo />,
  "missed-call-textback": () => <MissedCallDemo />,
  "micro-crm": () => <MicroCrmDemo />,
  "monday-email": () => <MondayEmailDemo />,
};

export default async function DemoPage({
  params,
}: PageProps<"/software/[slug]">) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();
  return <DemoShell tool={tool}>{demos[tool.slug]()}</DemoShell>;
}
