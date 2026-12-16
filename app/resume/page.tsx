'use client';

import React from 'react';
import ScrollReveal from '../components/ScrollReveal';
import TypewriterTitle from '../components/TypewriterTitle';
import SectionBadge from '../components/SectionBadge';
import { EXPERIENCES } from '@/data/experiences';
import { CV_PDF_PATH } from '@/lib/contact';
import { SPIDER_HINTS } from '@/lib/spiderBuddy';

export default function ResumePage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-8 relative overflow-hidden">
      <div className="absolute top-10 right-0 w-96 h-96 bg-gradient-to-br from-rose-600/20 via-blue-600/20 dark:from-slate-500/10 dark:via-slate-600/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Header Section */}
      <ScrollReveal>
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <SectionBadge label="- My Experience" className="mb-3" />

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight min-h-[50px]">
              <TypewriterTitle text="Experience & Leadership" />
            </h1>
          </div>

          <a
            href={CV_PDF_PATH}
            download
            data-spider-say={SPIDER_HINTS.downloadCv}
            className="w-full sm:w-auto self-start md:self-auto bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-500 hover:to-red-500 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 dark:hover:from-slate-700 dark:hover:to-slate-800 text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg shadow-rose-600/40 dark:shadow-none border border-rose-400/40 dark:border-slate-700 hover:-translate-y-0.5 active:scale-95 inline-flex items-center justify-center gap-2 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            <span>Download Full CV</span>
            <svg
              aria-hidden="true"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
          </a>
        </div>
      </ScrollReveal>

      {/* Vertical Timeline */}
      <ol className="relative space-y-8 pb-6">
        {/* Continuous vertical thread centered through mobile col 1 (14px) and desktop col 2 (176 + 24 = 200px) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-[14px] md:left-[200px] -translate-x-1/2 w-px bg-gradient-to-b from-rose-500/80 via-rose-500/40 to-rose-500/15 dark:from-slate-300/60 dark:via-slate-500/35 dark:to-slate-700/15"
        />

        {EXPERIENCES.map((exp, index) => {
          const isCurrent = exp.period.includes('Present');
          const delayClass =
            index === 0 ? '' : index === 1 ? 'delay-100' : 'delay-200';

          return (
            <li key={`${exp.role}-${exp.period}`}>
              <ScrollReveal
                delayClass={delayClass}
                className="grid grid-cols-[28px_1fr] md:grid-cols-[176px_48px_1fr] items-start"
              >
                {/* Desktop Period Column */}
                <div className="hidden md:flex flex-col items-end pr-2 pt-5 text-right">
                  <span className="text-[11px] font-black text-rose-300 dark:text-slate-300 font-mono leading-snug">
                    {exp.period}
                  </span>
                </div>

                {/* Thread Node Column */}
                <div className="relative z-10 flex justify-center pt-[22px]">
                  <span
                    aria-hidden="true"
                    className={`block w-[15px] h-[15px] rounded-[2px] border-2 ${
                      isCurrent
                        ? 'bg-rose-500 border-rose-200 dark:bg-slate-100 dark:border-slate-400 timeline-node-live'
                        : 'bg-[#0B1120] dark:bg-[#050508] border-rose-500/80 dark:border-slate-500'
                    }`}
                  />
                </div>

                {/* Experience Card Column */}
                <article className="min-w-0 ml-3 md:ml-2 bg-gradient-to-br from-[#0F172A] via-[#1C0D1B] to-[#0D1527] dark:from-[#08080D] dark:via-[#12121A] dark:to-[#050508] p-6 sm:p-7 rounded-2xl border-2 border-rose-500/45 dark:border-slate-800 hover:border-blue-400 dark:hover:border-slate-600 shadow-xl transition-colors duration-300 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-rose-600/15 to-blue-600/15 dark:from-slate-500/10 dark:to-transparent rounded-bl-full pointer-events-none"></div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    {/* Mobile Period */}
                    <span className="md:hidden text-[10px] font-black text-rose-300 dark:text-slate-300 font-mono bg-[#0E1628] dark:bg-slate-900 px-3 py-1 rounded-full border border-rose-500/40 dark:border-slate-700">
                      {exp.period}
                    </span>

                    {isCurrent && (
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider font-mono text-emerald-300 bg-emerald-500/15 border border-emerald-400/40 px-2.5 py-1 rounded-full md:ml-auto">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                        />
                        Current
                      </span>
                    )}
                  </div>

                  <h2 className="text-base sm:text-lg font-black text-white mb-1 leading-snug">
                    {exp.role}
                  </h2>

                  <p className="text-xs font-black text-rose-300 dark:text-slate-300">
                    {exp.organization}
                  </p>
                  <p className="text-[11px] font-extrabold text-slate-300 dark:text-slate-400 mb-3">
                    {exp.institution}
                  </p>

                  <p className="text-slate-200 text-xs sm:text-sm font-bold leading-relaxed">
                    {exp.description}
                  </p>
                </article>
              </ScrollReveal>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
