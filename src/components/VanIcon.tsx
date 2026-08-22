export function VanIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 26V14a2 2 0 0 1 2-2h26v18H4a2 2 0 0 1-2-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M30 12h13.2a3 3 0 0 1 2.36 1.15l6.8 8.72A3 3 0 0 1 53 23.7V26a2 2 0 0 1-2 2H30V12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M40 18h9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="15" cy="30" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="43" cy="30" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M19 30h20" stroke="currentColor" strokeWidth="2" />
      <path d="M2 20h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LeafBadgeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="2" />
      <path
        d="M13 27c-1-7 3-13 12-14 1 9-3 14-12 14Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
