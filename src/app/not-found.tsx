import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        {/* Broken and mended ceramic motif */}
        <div className="w-24 h-24 mx-auto mb-8 relative">
          <svg viewBox="0 0 96 96" fill="none" className="w-full h-full" aria-hidden="true">
            <path
              d="M48 16 L32 28 L28 48 L32 68 L48 80 L64 68 L68 48 L64 28 Z"
              fill="var(--cream)"
              stroke="var(--ink)"
              strokeWidth="0.5"
            />
            <path
              d="M48 16 L48 80"
              stroke="var(--gold)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M28 48 L68 48"
              stroke="var(--gold)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M32 28 L48 48 L64 68"
              stroke="var(--gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M64 28 L48 48 L32 68"
              stroke="var(--gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p className="text-xs tracking-[0.3em] uppercase text-clay mb-4">404</p>
        <h1 className="font-display text-display-md text-ink mb-4 text-balance">
          This page was broken.
        </h1>
        <p className="text-warmgray leading-relaxed mb-8">
          But every break is an opportunity. This one leads home.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-ink text-bone px-8 py-4 text-sm tracking-wider uppercase font-medium hover:bg-clay transition-colors duration-300"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}