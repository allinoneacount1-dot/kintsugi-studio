'use client';

import { useEffect, useRef } from 'react';

interface GoldSeamProps {
  className?: string;
  delay?: number;
  direction?: 'down' | 'right' | 'diagonal';
}

export default function GoldSeam({
  className = '',
  delay = 0,
  direction = 'down',
}: GoldSeamProps) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const length = path.getTotalLength();
            path.style.strokeDasharray = `${length}`;
            path.style.strokeDashoffset = `${length}`;

            setTimeout(() => {
              path.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.22, 1, 0.36, 1)';
              path.style.strokeDashoffset = '0';
            }, delay);

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(path.parentElement || path);

    return () => observer.disconnect();
  }, [delay]);

  const getPath = () => {
    switch (direction) {
      case 'right':
        return 'M0 0.5 L100 0.5';
      case 'diagonal':
        return 'M0 0 L100 100';
      case 'down':
      default:
        return 'M0.5 0 L0.5 100';
    }
  };

  return (
    <svg
      className={`overflow-visible ${className}`}
      viewBox={direction === 'right' || direction === 'diagonal' ? '0 0 100 100' : '0 0 1 100'}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d={getPath()}
        stroke="var(--gold)"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
