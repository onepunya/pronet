export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" className="fill-signal" />
      <path
        d="M5.5 21.5C9.2 9.2 22.8 9.2 26.5 21.5"
        fill="none"
        className="stroke-ink"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="16" cy="15.2" r="3" className="fill-sand" />
    </svg>
  );
}
