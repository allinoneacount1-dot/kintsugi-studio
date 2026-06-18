'use client';

import ScrollReveal from '@/components/ScrollReveal';
import GoldSeam from '@/components/GoldSeam';
import { processSteps } from '@/lib/data';

export default function ProcessPage() {
  return (
    <section className="pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-clay mb-4">Process</p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1 className="font-display text-display-xl text-ink mb-6 text-balance">
            How we
            <br />
            <span className="text-clay">work.</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-warmgray text-lg max-w-xl mb-20 leading-relaxed">
            Our process is built on the Kintsugi philosophy — we don&apos;t rush past the
            broken parts. We sit with them, understand them, and transform them.
          </p>
        </ScrollReveal>

        {/* Process steps with connecting gold seam */}
        <div className="relative">
          {/* Vertical gold seam */}
          <div className="absolute left-[23px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px">
            <GoldSeam direction="down" className="w-full h-full" />
          </div>

          <div className="space-y-20">
            {processSteps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 150}>
                <div className={`relative flex gap-8 md:gap-16 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Step number node */}
                  <div className="relative z-10 shrink-0">
                    <div className="w-12 h-12 bg-bone border-2 border-gold flex items-center justify-center">
                      <span className="font-display text-sm font-bold text-gold">{step.number}</span>
                    </div>
                  </div>

                  {/* Step content */}
                  <div className={`flex-1 pb-8 ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <h3 className="font-display text-display-sm text-ink mb-4">{step.title}</h3>
                    <p className="text-warmgray leading-relaxed max-w-md">{step.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
