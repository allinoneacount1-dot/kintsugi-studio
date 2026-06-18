'use client';

import ScrollReveal from './ScrollReveal';

export default function ManifestoStrip() {
  return (
    <section className="py-20 md:py-28 px-6 lg:px-12 relative overflow-hidden" aria-label="Manifesto">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-2">
              <p className="text-xs tracking-[0.3em] uppercase text-clay">Manifesto</p>
            </div>
            <div className="md:col-span-10">
              <h2 className="font-display text-display-lg leading-[1.05] text-ink text-balance">
                We believe that every broken thing,
                <br className="hidden md:block" />
                mended with care and gold,
                <br className="hidden md:block" />
                becomes <span className="text-clay italic">more beautiful</span> than it was before.
              </h2>
            </div>
          </div>
        </ScrollReveal>

        {/* Decorative gold lines */}
        <div className="absolute top-0 right-0 w-32 h-full pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 100 400" className="w-full h-full opacity-20">
            <path d="M80 0 L60 100 L80 200 L60 300 L80 400" stroke="var(--gold)" strokeWidth="0.5" fill="none" />
            <path d="M90 0 L70 100 L90 200 L70 300 L90 400" stroke="var(--gold)" strokeWidth="0.3" fill="none" />
          </svg>
        </div>
      </div>
    </section>
  );
}
