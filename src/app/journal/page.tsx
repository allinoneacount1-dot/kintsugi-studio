'use client';

import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import { journalEntries } from '@/lib/data';

export default function JournalPage() {
  return (
    <section className="pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-clay mb-4">Journal</p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1 className="font-display text-display-xl text-ink mb-6 text-balance">
            Notes on
            <br />
            <span className="text-clay">craft.</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-warmgray text-lg max-w-xl mb-16 leading-relaxed">
            Thoughts on design, imperfection, and the art of making things that matter.
          </p>
        </ScrollReveal>

        {/* Article list */}
        <div className="space-y-0">
          {journalEntries.map((entry, i) => (
            <ScrollReveal key={entry.slug} delay={i * 100}>
              <Link
                href={`/journal/${entry.slug}`}
                className="group block py-8 border-t border-ink/10 first:border-t-0"
              >
                <div className="flex items-start justify-between gap-8">
                  <div className="flex-1">
                    <h2 className="font-display text-display-sm text-ink group-hover:text-clay transition-colors duration-300 mb-3">
                      {entry.title}
                    </h2>
                    <p className="text-warmgray leading-relaxed max-w-xl mb-4">
                      {entry.excerpt}
                    </p>
                    <div className="flex gap-2">
                      {entry.tags.map((tag) => (
                        <span key={tag} className="text-[10px] tracking-wider uppercase text-sage">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="hidden sm:flex flex-col items-end gap-1 shrink-0 text-right">
                    <span className="text-xs text-warmgray">{entry.readTime}</span>
                    <time className="text-xs text-warmgray/60">{entry.date}</time>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
