import type { SoftwareTool } from "@/lib/software-data";

const paths: Record<SoftwareTool["icon"], string> = {
  inbox: "M3 13l3-8h12l3 8v6H3v-6zm0 0h5l1 3h6l1-3h5",
  pound: "M16 7a4 4 0 00-7.5 2v3m0 0H6m2.5 0V17c0 1.5-1 2.5-2.5 3h12M8.5 13H14",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z",
  phone:
    "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  people:
    "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zm-6 9a6 6 0 0112 0M17 11a3 3 0 100-6M21 20a5 5 0 00-4-4.9",
  mail: "M3 6h18v12H3V6zm0 0l9 7 9-7",
};

export function ToolIcon({
  icon,
  className = "h-6 w-6",
}: {
  icon: SoftwareTool["icon"];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[icon]} />
    </svg>
  );
}
