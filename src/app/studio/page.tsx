'use client';

import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import { works } from '@/lib/data';

export default function StudioPage() {
  return (
    <section className="pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-clay mb-4">Studio</p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1 className="font-display text-display-xl text-ink mb-6 text-balance">
            Selected
            <br />
            <span className="text-clay">work.</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-warmgray text-lg max-w-xl mb-16 leading-relaxed">
            Each project is a story of breakage and repair. We find the cracks,
            and we fill them with gold.
          </p>
        </ScrollReveal>

        {/* Work grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work, i) => (
            <ScrollReveal key={work.slug} delay={i * 100}>
              <Link href={`/work/${work.slug}`} className="group block">
                <div className="aspect-[4/5] bg-ink/5 relative overflow-hidden mb-6 border border-ink/10 group-hover:border-gold/30 transition-colors duration-500">
                  {/* Abstract shape */}
                  <svg
                    viewBox="0 0 400 500"
                    fill="none"
                    className="absolute inset-0 w-full h-full"
                    aria-hidden="true"
                  >
                    <circle
                      cx={180 + (i % 3) * 20}
                      cy={200 + (i % 2) * 50}
                      r={80 + (i % 3) * 20}
                      stroke="var(--gold)"
                      strokeWidth="0.5"
                      opacity="0.3"
                    />
                    <path
                      d={`M${150 + i * 15} ${150 + i * 10} L${200 + i * 5} ${250 + i * 15} L${250 + i * 10} ${350 + i * 5}`}
                      stroke="var(--gold)"
                      strokeWidth="0.8"
                      strokeLinecap="round"
                      opacity="0.4"
                    />
                  </svg>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-500 flex items-center justify-center">
                    <span className="text-bone text-xs tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      View Project
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl text-ink group-hover:text-clay transition-colors duration-300 mb-1">
                      {work.title}
                    </h3>
                    <p className="text-warmgray text-sm leading-relaxed line-clamp-2">
                      {work.description}
                    </p>
                  </div>
                  <span className="text-xs text-warmgray shrink-0 mt-1">{work.year}</span>
                </div>

                <div className="flex gap-2 mt-3">
                  {work.tags.map((tag) => (
                    <span key={tag} className="text-[10px] tracking-wider uppercase text-sage border border-sage/30 px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
