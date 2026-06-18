'use client';

import Link from 'next/link';
import ScrollReveal from './ScrollReveal';
import { works } from '@/lib/data';

export default function FeaturedWork() {
  const featured = works.slice(0, 3);

  return (
    <section className="py-24 md:py-32 px-6 lg:px-12 bg-cream" aria-label="Featured work">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-clay mb-3">Selected Work</p>
              <h2 className="font-display text-display-md text-ink">
                Stories told
                <br />
                through craft
              </h2>
            </div>
            <Link
              href="/studio"
              className="hidden md:inline-flex items-center gap-2 text-clay text-sm tracking-wider uppercase font-medium hover:gap-4 transition-all duration-300"
            >
              View all
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((work, i) => (
            <ScrollReveal key={work.slug} delay={i * 150}>
              <Link href={`/work/${work.slug}`} className="group block">
                <div className="aspect-[4/5] bg-ink relative overflow-hidden mb-6">
                  {/* Abstract ceramic-inspired shape */}
                  <svg
                    viewBox="0 0 400 500"
                    fill="none"
                    className="absolute inset-0 w-full h-full opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                    aria-hidden="true"
                  >
                    <circle cx="200" cy="250" r="120" stroke="var(--gold)" strokeWidth="0.5" />
                    <path
                      d={`M${160 + i * 20} 150 L${200 + i * 10} 250 L${240 + i * 15} 350`}
                      stroke="var(--gold)"
                      strokeWidth="1"
                      strokeLinecap="round"
                    />
                  </svg>
                  {/* Category tag */}
                  <div className="absolute bottom-6 left-6">
                    <span className="text-xs tracking-[0.2em] uppercase text-bone/60">
                      {work.category}
                    </span>
                  </div>
                </div>
                <h3 className="font-display text-xl text-ink group-hover:text-clay transition-colors duration-300 mb-2">
                  {work.title}
                </h3>
                <p className="text-warmgray text-sm leading-relaxed line-clamp-2">
                  {work.description}
                </p>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10 md:hidden text-center">
          <Link
            href="/studio"
            className="inline-flex items-center gap-2 text-clay text-sm tracking-wider uppercase font-medium"
          >
            View all work
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
