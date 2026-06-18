'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MagneticButton from './MagneticButton';
import ScrollReveal from './ScrollReveal';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* Left — Text */}
          <div className="lg:col-span-7 space-y-8">
            <ScrollReveal delay={200}>
              <p className="text-xs tracking-[0.3em] uppercase text-clay font-medium">
                Studio Kintsugi
              </p>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <h1 className="font-display text-display-xl text-balance leading-[0.95]">
                Mended
                <br />
                <span className="text-clay">by design.</span>
                <br />
                Built to
                <br />
                <span className="relative inline-block">
                  last.
                  {/* Gold crack through "last" */}
                  <svg
                    className="absolute -top-2 -left-4 w-[calc(100%+2rem)] h-[calc(100%+1rem)] pointer-events-none"
                    viewBox="0 0 200 60"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 30 L40 25 L70 35 L100 20 L130 30 L160 25 L190 30"
                      stroke="var(--gold)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      fill="none"
                      className={mounted ? 'gold-crack-animated' : ''}
                      style={{ strokeDasharray: 300, strokeDashoffset: mounted ? 0 : 300 }}
                    />
                  </svg>
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={600}>
              <p className="text-warmgray text-lg max-w-md leading-relaxed">
                Treating imperfection as beauty, structure as honesty. Every crack tells a story.
                Every repair adds value.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={800}>
              <div className="flex flex-wrap gap-4 pt-4">
                <MagneticButton href="/studio" variant="primary">
                  Enter Studio
                </MagneticButton>
                <MagneticButton href="/philosophy" variant="secondary">
                  Our Philosophy
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — Ceramic Plate SVG */}
          <motion.div
            className="lg:col-span-5 relative"
            style={{ y: parallaxY, opacity }}
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Ceramic plate — broken fragments with gold seams */}
              <svg
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                aria-label="Broken ceramic plate mended with gold"
                role="img"
              >
                {/* Fragment 1 — top left */}
                <motion.path
                  d="M200 40 L120 80 L80 160 L120 200 L200 180 Z"
                  fill="var(--cream)"
                  stroke="var(--ink)"
                  strokeWidth="0.5"
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: -4, y: -4 }}
                  transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
                />
                {/* Fragment 2 — top right */}
                <motion.path
                  d="M200 40 L280 80 L320 160 L280 200 L200 180 Z"
                  fill="var(--bone)"
                  stroke="var(--ink)"
                  strokeWidth="0.5"
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: 4, y: -4 }}
                  transition={{ duration: 2, ease: 'easeOut', delay: 0.7 }}
                />
                {/* Fragment 3 — bottom left */}
                <motion.path
                  d="M120 200 L80 280 L120 360 L200 320 L200 180 Z"
                  fill="var(--bone)"
                  stroke="var(--ink)"
                  strokeWidth="0.5"
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: -4, y: 4 }}
                  transition={{ duration: 2, ease: 'easeOut', delay: 0.9 }}
                />
                {/* Fragment 4 — bottom right */}
                <motion.path
                  d="M280 200 L320 280 L280 360 L200 320 L200 180 Z"
                  fill="var(--cream)"
                  stroke="var(--ink)"
                  strokeWidth="0.5"
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: 4, y: 4 }}
                  transition={{ duration: 2, ease: 'easeOut', delay: 1.1 }}
                />
                {/* Fragment 5 — center left */}
                <motion.path
                  d="M120 200 L200 180 L200 220 L160 240 L100 220 Z"
                  fill="var(--cream)"
                  stroke="var(--ink)"
                  strokeWidth="0.3"
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: -3, y: 0 }}
                  transition={{ duration: 2, ease: 'easeOut', delay: 0.8 }}
                />
                {/* Fragment 6 — center right */}
                <motion.path
                  d="M280 200 L200 180 L200 220 L240 240 L300 220 Z"
                  fill="var(--bone)"
                  stroke="var(--ink)"
                  strokeWidth="0.3"
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: 3, y: 0 }}
                  transition={{ duration: 2, ease: 'easeOut', delay: 1.0 }}
                />

                {/* Gold seams — connecting fragments */}
                {/* Vertical center seam */}
                <motion.path
                  d="M200 40 L200 180 L200 220 L200 320"
                  stroke="var(--gold)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.5, ease: 'easeInOut', delay: 1.5 }}
                />
                {/* Horizontal center seam */}
                <motion.path
                  d="M80 200 L120 200 L200 180 L280 200 L320 200"
                  stroke="var(--gold)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.5, ease: 'easeInOut', delay: 1.8 }}
                />
                {/* Diagonal seam */}
                <motion.path
                  d="M120 80 L200 180 L280 280"
                  stroke="var(--gold)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: 'easeInOut', delay: 2.0 }}
                />
                {/* Counter diagonal */}
                <motion.path
                  d="M280 80 L200 180 L120 280"
                  stroke="var(--gold)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: 'easeInOut', delay: 2.2 }}
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-warmgray">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-warmgray to-transparent" />
      </motion.div>
    </section>
  );
}
