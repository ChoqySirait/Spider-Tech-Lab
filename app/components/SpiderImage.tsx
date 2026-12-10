'use client';

import React from 'react';
import Image from 'next/image';
import { useTheme } from '../context/ThemeContext';

interface SpiderImageProps {
  lightSrc: string;
  darkSrc: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  sizes?: string;
  preload?: boolean;
}

export default function SpiderImage({
  lightSrc,
  darkSrc,
  alt,
  className = '',
  width = 800,
  height = 800,
  sizes = '(max-width: 1024px) 340px, 380px',
  preload = false,
}: SpiderImageProps) {
  const { theme, mounted } = useTheme();

  // Mencegah glitch SSR
  const currentSrc = !mounted ? lightSrc : theme === 'dark' ? darkSrc : lightSrc;

  return (
    <Image
      key={currentSrc}
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      className={`${className} spider-mask-radial transition-all duration-300`}
    />
  );
}
