'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import ScrollReveal from '@/components/ScrollReveal';
import { journalEntries } from '@/lib/data';

interface JournalDetailProps {
  params: { slug: string };
}

export default function JournalDetailPage({ params }: JournalDetailProps) {
  const entry = journalEntries.find((e) => e.slug === params.slug);

  if (!entry) {
    notFound();
  }

  const entryIndex = journalEntries.findIndex((e) => e.slug === params.slug);
  const prevEntry = entryIndex > 0 ? journalEntries[entryIndex - 1] : null;
  const nextEntry = entryIndex < journalEntries.length - 1 ? journalEntries[entryIndex + 1] : null;

  return (
    <article className="pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-warmgray text-xs tracking-wider uppercase font-medium hover:text-clay transition-colors duration-300 mb-8"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M13 8H3M7 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to Journal
          </Link>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="flex items-center gap-4 text-xs text-warmgray mb-4">
            <time>{entry.date}</time>
            <span aria-hidden="true">&middot;</span>
            <span>{entry.readTime}</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <h1 className="font-display text-display-lg text-ink mb-8 text-balance">
            {entry.title}
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="flex gap-2 mb-12">
            {entry.tags.map((tag) => (
              <span key={tag} className="text-[10px] tracking-wider uppercase text-sage border border-sage/30 px-2 py-0.5">
                {tag}
              </span>
            ))}
          </div>
        </ScrollReveal>

        {/* Article content */}
        <ScrollReveal delay={250}>
          <div className="prose-custom space-y-4 text-warmgray leading-relaxed">
            {entry.content.split('\n').map((paragraph, i) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={i} className="font-display text-display-sm text-ink mt-12 mb-6">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return (
                  <p key={i} className="font-semibold text-ink text-lg mt-8 mb-4">
                    {paragraph.replace(/\*\*/g, '')}
                  </p>
                );
              }
              if (paragraph.trim() === '') {
                return <div key={i} className="h-4" />;
              }
              return (
                <p key={i} className="leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Navigation between entries */}
        <div className="flex justify-between items-center pt-12 mt-16 border-t border-ink/10">
          <div>
            {prevEntry && (
              <Link
                href={`/journal/${prevEntry.slug}`}
                className="group flex items-center gap-2 text-warmgray hover:text-clay transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M13 8H3M7 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] tracking-wider uppercase text-warmgray group-hover:text-clay transition-colors">Previous</p>
                  <p className="text-sm text-ink max-w-[200px] truncate">{prevEntry.title}</p>
                </div>
              </Link>
            )}
          </div>
          <div>
            {nextEntry && (
              <Link
                href={`/journal/${nextEntry.slug}`}
                className="group flex items-center gap-2 text-right text-warmgray hover:text-clay transition-colors duration-300"
              >
                <div>
                  <p className="text-[10px] tracking-wider uppercase text-warmgray group-hover:text-clay transition-colors">Next</p>
                  <p className="text-sm text-ink max-w-[200px] truncate">{nextEntry.title}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}