'use client';

import ScrollReveal from '@/components/ScrollReveal';
import GoldSeam from '@/components/GoldSeam';

export default function PhilosophyPage() {
  return (
    <article className="pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <ScrollReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-clay mb-4">Philosophy</p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1 className="font-display text-display-xl text-ink mb-8 text-balance">
            Imperfection
            <br />
            <span className="text-clay">as beauty.</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-warmgray text-xl leading-relaxed max-w-2xl mb-16">
            Kintsugi — literally &ldquo;golden joinery&rdquo; — is the Japanese art of repairing
            broken pottery with gold. Rather than disguising the damage, the repair becomes a
            celebrated part of the object&apos;s history.
          </p>
        </ScrollReveal>

        {/* Gold seam divider */}
        <div className="w-px h-32 mx-auto mb-16">
          <GoldSeam direction="down" className="w-full h-full" />
        </div>

        {/* Editorial content */}
        <div className="space-y-16">
          <ScrollReveal>
            <section>
              <h2 className="font-display text-display-sm text-ink mb-6">The Philosophy</h2>
              <div className="space-y-4 text-warmgray leading-relaxed">
                <p>
                  There is a particular kind of beauty in things that have been broken and repaired.
                  Not hidden, not replaced, but mended — the damage acknowledged, the repair made
                  visible, the history honored.
                </p>
                <p>
                  This is the core of Kintsugi. But it is also, we argue, the most honest approach
                  to design. Every system breaks eventually. Every interface encounters the unexpected.
                  Every user brings chaos to order. The question is not whether your design will break,
                  but what happens when it does.
                </p>
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section>
              <h2 className="font-display text-display-sm text-ink mb-6">Designing for Breakage</h2>
              <div className="space-y-4 text-warmgray leading-relaxed">
                <p>
                  When we approach a project, we start with a different question: not &ldquo;how do
                  we prevent this from breaking?&rdquo; but &ldquo;how do we make the breaking
                  beautiful?&rdquo;
                </p>
                <p>
                  This means building systems that gracefully degrade. Interfaces that reveal their
                  structure under stress rather than collapsing into nothing. Error states that feel
                  like natural extensions of the experience, not afterthoughts.
                </p>
              </div>
            </section>
          </ScrollReveal>

          {/* Pull quote */}
          <ScrollReveal>
            <blockquote className="border-l-2 border-gold pl-8 py-4 my-16">
              <p className="font-display text-display-sm text-ink italic leading-snug">
                Every crack is an opportunity. Every repair is an act of creation. Every broken
                thing, mended with gold, becomes more valuable than it was before.
              </p>
            </blockquote>
          </ScrollReveal>

          <ScrollReveal>
            <section>
              <h2 className="font-display text-display-sm text-ink mb-6">The Gold in the Cracks</h2>
              <div className="space-y-4 text-warmgray leading-relaxed">
                <p>
                  Every crack tells a story. A 404 page is not a failure — it is an opportunity to
                  demonstrate care. A loading state is not a pause — it is a moment of anticipation.
                  An error message is not a dead end — it is a conversation.
                </p>
                <p>
                  When we fill these cracks with gold — with intention, with craft, with beauty — we
                  transform weakness into strength. The repaired thing is more interesting, more
                  durable, more human than the thing that was never broken.
                </p>
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section>
              <h2 className="font-display text-display-sm text-ink mb-6">Practical Application</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                {[
                  {
                    title: 'Graceful Degradation',
                    description: 'Every component has a fallback state. Every interaction has an alternative path. The experience survives contact with reality.',
                  },
                  {
                    title: 'Visible Repair',
                    description: 'When something goes wrong, we don\'t hide it. We acknowledge it, we learn from it, and we make the repair part of the story.',
                  },
                  {
                    title: 'Resilient Systems',
                    description: 'We build for the breaks we can predict and the ones we can\'t. Redundancy is not waste — it is respect for complexity.',
                  },
                ].map((item, i) => (
                  <div key={i} className="border-t border-ink/10 pt-6">
                    <h3 className="font-display text-lg text-ink mb-3">{item.title}</h3>
                    <p className="text-warmgray text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section>
              <h2 className="font-display text-display-sm text-ink mb-6">Conclusion</h2>
              <div className="space-y-4 text-warmgray leading-relaxed">
                <p>
                  The pursuit of perfection is a pursuit of illusion. The pursuit of resilience —
                  of beauty in breakage, of strength in repair — is a pursuit of truth.
                </p>
                <p>
                  This is not just a design philosophy. It is a way of being in the world.
                </p>
              </div>
            </section>
          </ScrollReveal>
        </div>

        {/* Timeline — animated gold seam */}
        <div className="mt-24 relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px">
            <GoldSeam direction="down" className="w-full h-full" />
          </div>

          <div className="space-y-24">
            {[
              { year: '2020', text: 'Founded on the belief that imperfection is not a flaw to be fixed, but a story to be told.' },
              { year: '2022', text: 'Expanded into digital craft, bringing the philosophy of Kintsugi to interfaces and experiences.' },
              { year: '2024', text: 'Recognized by Awwwards, CSS Design Awards, and FWA for our approach to honest design.' },
              { year: '2026', text: 'Continuing to push the boundaries of what digital craft can be when it embraces imperfection.' },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className={`relative flex items-start gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="w-12 h-12 bg-bone border border-gold rounded-full flex items-center justify-center relative z-10 shrink-0 ml-0 md:ml-0">
                    <span className="text-xs font-medium text-gold">{item.year}</span>
                  </div>
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'} pl-4 md:pl-0`}>
                    <p className="text-warmgray leading-relaxed">{item.text}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
