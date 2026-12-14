'use client';

import React, { useState, useEffect } from 'react';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

export default function TypewriterLoop({ text }: { text: string }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const isAtEnd = !isDeleting && index === text.length;
    const isAtStartAfterDelete = isDeleting && index === 0;

    // Use a single timeout per transition so unmount always cancels any pending pause or tick.
    const delay = isAtEnd ? 2500 : isAtStartAfterDelete ? 500 : isDeleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (!isDeleting && index < text.length) {
        setDisplayedText((prev) => prev + text[index]);
        setIndex((prev) => prev + 1);
      } else if (isDeleting && index > 0) {
        setDisplayedText((prev) => prev.slice(0, -1));
        setIndex((prev) => prev - 1);
      } else if (isAtEnd) {
        setIsDeleting(true);
      } else if (isAtStartAfterDelete) {
        setIsDeleting(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [index, isDeleting, text, prefersReducedMotion]);

  return (
    <span className="inline-block relative">
      <span className="bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 bg-clip-text text-transparent font-black drop-shadow-[0_0_15px_rgba(244,63,94,0.7)]">
        {prefersReducedMotion ? text : displayedText}
      </span>
      {!prefersReducedMotion && (
        <span aria-hidden="true" className="animate-pulse text-rose-500 font-mono ml-1 font-bold">|</span>
      )}
    </span>
  );
}
