'use client';

import ScrollReveal from './ScrollReveal';
import MagneticButton from './MagneticButton';

export default function CTASection() {
  return (
    <section className="py-24 md:py-32 px-6 lg:px-12 bg-ink" aria-label="Call to action">
      <div className="max-w-4xl mx-auto text-center">
        <ScrollReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-gold/60 mb-6">Begin</p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h2 className="font-display text-display-md text-bone mb-6 text-balance">
            Ready to mend your story?
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-warmgray text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Every project begins with a conversation. Tell us about your vision,
            and we&apos;ll show you how the cracks can become golden.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="flex flex-wrap justify-center gap-4">
            <MagneticButton href="/contact" variant="primary">
              Start a Project
            </MagneticButton>
            <MagneticButton href="/studio" variant="secondary">
              See Our Work
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
