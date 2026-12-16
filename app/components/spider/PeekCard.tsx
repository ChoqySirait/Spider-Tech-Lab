'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import PixelSpider from './PixelSpider';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

const HOVER_NONE_QUERY = '(hover: none)';

function subscribeHoverNone(callback: () => void) {
  const mq = window.matchMedia(HOVER_NONE_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

const getHoverNoneSnapshot = () => window.matchMedia(HOVER_NONE_QUERY).matches;
const getHoverNoneServerSnapshot = () => false;

export interface PeekCardProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: 'left' | 'right';
}

export default function PeekCard({
  side = 'right',
  className = '',
  children,
  ...props
}: PeekCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [inCenter, setInCenter] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouchDevice = useSyncExternalStore(
    subscribeHoverNone,
    getHoverNoneSnapshot,
    getHoverNoneServerSnapshot,
  );

  useEffect(() => {
    const el = cardRef.current;
    if (!el || !isTouchDevice) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInCenter(entry.isIntersecting);
        }
      },
      {
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0,
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isTouchDevice]);

  const peeking = isTouchDevice && inCenter;

  return (
    <div
      ref={cardRef}
      data-peek={peeking ? 'true' : 'false'}
      className={`peek-card group relative ${className}`.trim()}
      {...props}
    >
      <div
        aria-hidden="true"
        className={`peek-spider absolute bottom-full pointer-events-none z-10 ${
          side === 'left' ? 'left-4' : 'right-4'
        }`}
        style={{ width: 55, height: 26, overflow: 'hidden' }}
      >
        <div
          className="peek-spider-inner"
          data-legs={prefersReducedMotion ? 'still' : 'slow'}
        >
          <PixelSpider mood="idle" scale={2.5} noNub />
        </div>
      </div>
      {children}
    </div>
  );
}
