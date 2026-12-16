'use client';

import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_TRANSFORM = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
const HOVER_TRANSITION = 'transform 0.1s cubic-bezier(0.03, 0.98, 0.52, 0.99)';
const LEAVE_TRANSITION = 'transform 0.6s cubic-bezier(0.03, 0.98, 0.52, 0.99)';

export default function TiltCard({ children, className = '', style }: TiltCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      if (cardRef.current) {
        cardRef.current.style.transition = HOVER_TRANSITION;
        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.025)`;
      }
      if (glareRef.current) {
        glareRef.current.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(225, 29, 72, 0.22), transparent 60%)`;
        glareRef.current.style.opacity = '0.25';
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (cardRef.current) {
      cardRef.current.style.transition = LEAVE_TRANSITION;
      cardRef.current.style.transform = DEFAULT_TRANSFORM;
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transform: DEFAULT_TRANSFORM,
        transition: LEAVE_TRANSITION,
        willChange: 'transform',
      }}
      className={`relative overflow-hidden transition-colors duration-300 ${className}`}
    >
      {children}
      {/* Glare effect */}
      <div
        ref={glareRef}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-20"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(225, 29, 72, 0.22), transparent 60%)',
          opacity: 0,
        }}
      />
    </div>
  );
}
