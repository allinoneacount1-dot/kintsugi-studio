'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import ScrollReveal from '@/components/ScrollReveal';
import MagneticButton from '@/components/MagneticButton';
import { works } from '@/lib/data';

interface WorkDetailProps {
  params: { slug: string };
}

export default function WorkDetailPage({ params }: WorkDetailProps) {
  const work = works.find((w) => w.slug === params.slug);

  if (!work) {
    notFound();
  }

  const workIndex = works.findIndex((w) => w.slug === params.slug);
  const prevWork = workIndex > 0 ? works[workIndex - 1] : null;
  const nextWork = workIndex < works.length - 1 ? works[workIndex + 1] : null;

  return (
    <article className="pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <Link
            href="/studio"
            className="inline-flex items-center gap-2 text-warmgray text-xs tracking-wider uppercase font-medium hover:text-clay transition-colors duration-300 mb-8"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M13 8H3M7 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to Studio
          </Link>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="flex items-start justify-between gap-4 mb-4">
            <h1 className="font-display text-display-lg text-ink">{work.title}</h1>
            <span className="text-sm text-warmgray shrink-0 mt-2">{work.year}</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <div className="flex gap-2 mb-8">
            {work.tags.map((tag) => (
              <span key={tag} className="text-[10px] tracking-wider uppercase text-sage border border-sage/30 px-2 py-0.5">
                {tag}
              </span>
            ))}
          </div>
        </ScrollReveal>

        {/* Hero image placeholder */}
        <ScrollReveal delay={200}>
          <div className="aspect-[16/9] bg-ink/5 border border-ink/10 mb-16 flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 400 225" className="w-full h-full" aria-hidden="true">
              <circle cx="200" cy="112" r="60" stroke="var(--gold)" strokeWidth="0.5" opacity="0.3" fill="none" />
              <path d="M140 112 L260 112" stroke="var(--gold)" strokeWidth="0.5" opacity="0.3" />
              <path d="M200 52 L200 172" stroke="var(--gold)" strokeWidth="0.5" opacity="0.3" />
              <path d="M160 80 L240 144" stroke="var(--gold)" strokeWidth="0.8" opacity="0.4" />
              <path d="M240 80 L160 144" stroke="var(--gold)" strokeWidth="0.8" opacity="0.4" />
            </svg>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <ScrollReveal delay={250} className="md:col-span-2">
            <div className="space-y-4 text-warmgray leading-relaxed">
              <p>{work.longDescription}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="space-y-6">
              <div>
                <h3 className="text-xs tracking-wider uppercase text-ink mb-2">Client</h3>
                <p className="text-sm text-warmgray">{work.client}</p>
              </div>
              <div>
                <h3 className="text-xs tracking-wider uppercase text-ink mb-2">Outcome</h3>
                <p className="text-sm text-warmgray">{work.outcome}</p>
              </div>
              <div>
                <h3 className="text-xs tracking-wider uppercase text-ink mb-2">Category</h3>
                <p className="text-sm text-warmgray">{work.category}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Process video placeholder */}
        <ScrollReveal delay={350}>
          <div className="mb-16">
            <h2 className="font-display text-display-sm text-ink mb-6">Process</h2>
            <div className="aspect-video bg-ink/5 border border-ink/10 flex items-center justify-center">
              <div className="text-center">
                <p className="text-warmgray text-sm mb-2">Process video</p>
                <p className="text-xs text-warmgray/60">Behind the scenes coming soon</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Navigation between projects */}
        <div className="flex justify-between items-center pt-12 border-t border-ink/10">
          <div>
            {prevWork && (
              <Link
                href={`/work/${prevWork.slug}`}
                className="group flex items-center gap-2 text-warmgray hover:text-clay transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M13 8H3M7 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] tracking-wider uppercase text-warmgray group-hover:text-clay transition-colors">Previous</p>
                  <p className="text-sm text-ink">{prevWork.title}</p>
                </div>
              </Link>
            )}
          </div>
          <div>
            {nextWork && (
              <Link
                href={`/work/${nextWork.slug}`}
                className="group flex items-center gap-2 text-right text-warmgray hover:text-clay transition-colors duration-300"
              >
                <div>
                  <p className="text-[10px] tracking-wider uppercase text-warmgray group-hover:text-clay transition-colors">Next</p>
                  <p className="text-sm text-ink">{nextWork.title}</p>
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