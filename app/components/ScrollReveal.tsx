'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

interface ScrollRevealProps {
  children: React.ReactNode;
  delayClass?: string;
  className?: string;
}

export default function ScrollReveal({ children, delayClass = '', className = '' }: ScrollRevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentRef = ref.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(currentRef);

    return () => {
      observer.disconnect();
    };
  }, [prefersReducedMotion]);

  const revealed = prefersReducedMotion || isVisible;

  return (
    <div
      ref={ref}
      className={`${className} ${
        prefersReducedMotion
          ? 'opacity-100'
          : revealed
            ? `animate-fade-up ${delayClass}`
            : 'opacity-0 translate-y-7'
      } transition-all duration-300 motion-reduce:transition-none`}
    >
      {children}
    </div>
  );
}
