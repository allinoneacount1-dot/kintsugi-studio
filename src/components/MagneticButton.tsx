'use client';

import { useRef, useCallback } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
}

export default function MagneticButton({
  children,
  className = '',
  href,
  variant = 'primary',
  type = 'button',
  onClick,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const anchorRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = href ? anchorRef.current : buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  }, [href]);

  const handleMouseLeave = useCallback(() => {
    const el = href ? anchorRef.current : buttonRef.current;
    if (!el) return;
    el.style.transform = 'translate(0, 0)';
  }, [href]);

  const baseStyles = 'magnetic-btn inline-flex items-center justify-center transition-all duration-300';

  const variantStyles = {
    primary:
      'bg-ink text-bone px-8 py-4 text-sm tracking-wider uppercase font-medium hover:bg-clay',
    secondary:
      'border border-ink text-ink px-8 py-4 text-sm tracking-wider uppercase font-medium hover:bg-ink hover:text-bone',
    ghost:
      'text-ink px-4 py-2 text-sm tracking-wider uppercase font-medium hover:text-clay',
  };

  if (href) {
    return (
      <a
        ref={anchorRef}
        href={href}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef}
      type={type}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
