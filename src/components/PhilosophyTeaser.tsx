'use client';

import ScrollReveal from './ScrollReveal';
import GoldSeam from './GoldSeam';

export default function PhilosophyTeaser() {
  return (
    <section className="py-24 md:py-32 px-6 lg:px-12 relative" aria-label="Philosophy teaser">
      <div className="max-w-7xl mx-auto">
        {/* Gold seam connector from hero */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 overflow-hidden">
          <GoldSeam direction="down" className="w-full h-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Pull quote */}
          <ScrollReveal>
            <blockquote className="relative">
              <span className="absolute -top-8 -left-4 text-6xl text-gold/30 font-display" aria-hidden="true">
                &ldquo;
              </span>
              <p className="font-display text-display-md leading-tight text-ink">
                There is a crack in everything. That&apos;s how the gold gets in.
              </p>
              <footer className="mt-6 text-sm text-warmgray tracking-wider uppercase">
                — Adapted from Leonard Cohen
              </footer>
            </blockquote>
          </ScrollReveal>

          {/* Right — Description */}
          <ScrollReveal delay={200}>
            <div className="space-y-6">
              <p className="text-warmgray leading-relaxed">
                Kintsugi is the Japanese art of repairing broken pottery with gold lacquer.
                Rather than disguising the damage, the repair becomes a celebrated part of
                the object&apos;s history — a golden seam that tells the story of breakage and renewal.
              </p>
              <p className="text-warmgray leading-relaxed">
                We apply this philosophy to digital craft. Every project we take on embraces
                imperfection as beauty, structure as honesty. We don&apos;t hide the cracks in
                your story — we fill them with gold.
              </p>
              <a
                href="/philosophy"
                className="inline-flex items-center gap-2 text-clay text-sm tracking-wider uppercase font-medium hover:gap-4 transition-all duration-300"
              >
                Read our philosophy
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
