export function BenchMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.5 9.5h19M9.5 9.5v12" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15.5" cy="15.5" r="2.25" fill="currentColor" />
    </svg>
  );
}
