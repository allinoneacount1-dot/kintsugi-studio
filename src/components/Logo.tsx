export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kintsugi logo"
      role="img"
    >
      {/* Left ceramic fragment */}
      <path
        d="M8 8 L8 40 L22 40 L26 32 L20 20 L26 8 Z"
        fill="var(--ink)"
        className="transition-colors duration-300"
      />
      {/* Right ceramic fragment */}
      <path
        d="M22 8 L28 20 L22 32 L26 40 L40 40 L40 8 Z"
        fill="var(--ink)"
        className="transition-colors duration-300"
      />
      {/* Gold seam - diagonal crack between fragments */}
      <path
        d="M24 6 L20 18 L24 24 L20 32 L24 42"
        stroke="var(--gold)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="gold-crack transition-all duration-500 hover:stroke-[var(--clay)]"
      />
    </svg>
  );
}
