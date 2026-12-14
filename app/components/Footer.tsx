'use client';

import React from 'react';
import Link from 'next/link';
import {
  EMAIL_COMPOSE_URL,
  GITHUB_PROFILE_URL,
  LINKEDIN_PROFILE_URL,
  createWhatsAppUrl,
} from '@/lib/contact';

const FOOTER_NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Resume', path: '/resume' },
  { name: 'Certifications', path: '/certifications' },
  { name: 'Contact', path: '/contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-rose-900/30 dark:border-slate-800/80 bg-[#0B1120]/90 dark:bg-[#050508]/95 backdrop-blur-md mt-12">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div className="space-y-3">
            <Link
              href="/"
              aria-label="Spider-Tech Lab Home"
              className="inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-lg"
            >
              <span
                aria-hidden="true"
                className="block h-[28px] w-[82px] bg-[#C71936] dark:bg-[#E7E9EF] transition-colors duration-200"
                style={{
                  maskImage: "url('/LogoChoqy.png')",
                  WebkitMaskImage: "url('/LogoChoqy.png')",
                  maskSize: 'contain',
                  WebkitMaskSize: 'contain',
                  maskPosition: 'center',
                  WebkitMaskPosition: 'center',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                }}
              />
              <span className="text-sm font-black tracking-tight text-white">Spider-Tech Lab</span>
            </Link>
            <p className="text-xs font-bold text-slate-300">
              Personal Portfolio — Choqy Pananda Sirait
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-[11px] font-black uppercase tracking-widest text-rose-400 dark:text-slate-400 font-mono mb-3">
              Navigation
            </h2>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-bold">
              {FOOTER_NAV_LINKS.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="text-slate-300 hover:text-rose-400 dark:hover:text-white transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 w-fit"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h2 className="text-[11px] font-black uppercase tracking-widest text-rose-400 dark:text-slate-400 font-mono mb-3">
              Connect
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-bold">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-rose-400 dark:hover:text-white transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 w-fit"
              >
                GitHub
              </a>
              <a
                href={LINKEDIN_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-blue-400 dark:hover:text-white transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 w-fit"
              >
                LinkedIn
              </a>
              <a
                href={createWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-emerald-400 dark:hover:text-white transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 w-fit"
              >
                WhatsApp
              </a>
              <a
                href={EMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-rose-400 dark:hover:text-white transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 w-fit"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-rose-900/30 dark:border-slate-800/80 text-center sm:text-left text-[11px] font-bold text-slate-400">
          © {currentYear} Choqy Pananda Sirait. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
