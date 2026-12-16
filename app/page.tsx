'use client';

import Link from 'next/link';
import ScrollReveal from './components/ScrollReveal';
import TypewriterLoop from './components/TypewriterLoop';
import SpiderImage from './components/SpiderImage';
import SectionBadge from './components/SectionBadge';
import PeekCard from './components/spider/PeekCard';
import { CURRENT_FOCUS_ITEMS } from '@/data/about';
import { SPIDER_HINTS } from '@/lib/spiderBuddy';
import {
  CV_PDF_PATH,
  EMAIL_COMPOSE_URL,
  GITHUB_PROFILE_URL,
  LINKEDIN_PROFILE_URL,
  createWhatsAppUrl,
} from '@/lib/contact';

export default function HomePage() {
  const mainSkills = ["System Analysis", "UI/UX Design", "Java & Web Dev", "Database Management"];

  return (
    <main className="max-w-6xl mx-auto px-6 relative overflow-hidden">
      {/* Ambient Red & Blue Spider Glow */}
      <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-gradient-to-tr from-rose-600/25 via-blue-600/15 dark:via-slate-500/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10"></div>

      <section className="py-2 sm:py-6 flex flex-col justify-center min-h-[calc(100vh-80px)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

          {/* Sisi Kiri: Teks Hero Utama (Skala Ringkas & Bebas Scrollbar) */}
          <div className="lg:col-span-7 flex flex-col justify-center items-start z-10">
            <ScrollReveal>
              <SectionBadge label="- Hello" className="mb-3" />
            </ScrollReveal>

            <ScrollReveal delayClass="delay-100">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight mb-2 tracking-tight text-white">
                <span className="block text-slate-100 text-lg sm:text-2xl font-bold mb-0.5">I&apos;m</span>
                {/* Height Lock Pas Agar Tidak Melompat Baris */}
                <div className="min-h-[1.25em] flex items-center">
                  <TypewriterLoop text="Choqy Pananda Sirait" />
                </div>
              </h1>
              <p className="text-xs sm:text-sm font-black uppercase tracking-wider text-rose-300 dark:text-slate-300 font-mono mb-3">
                Information Systems Student · Del Institute of Technology
              </p>
            </ScrollReveal>

            <ScrollReveal delayClass="delay-100">
              <p className="text-white text-sm sm:text-base lg:text-lg font-extrabold leading-snug mb-2 max-w-xl">
                Interested in software development, web technologies, and cybersecurity.
              </p>
              <p className="text-slate-200 text-xs sm:text-sm font-bold leading-relaxed mb-4 max-w-xl">
                I am an Information Systems student at Del Institute of Technology. I enjoy learning how applications are designed and developed, working with databases, and exploring different areas of technology through coursework and personal projects.
              </p>
            </ScrollReveal>

            {/* Quick Skill Badges */}
            <ScrollReveal delayClass="delay-200" className="w-full">
              <div className="flex flex-wrap gap-2 mb-5">
                {mainSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-white bg-gradient-to-r from-[#111A2E] to-[#1A0E1D] dark:from-[#0B0B10] dark:to-[#121218] border border-rose-500/40 dark:border-slate-800 hover:border-blue-400 px-3 py-1.5 rounded-lg shadow-md hover:scale-105 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </ScrollReveal>

            {/* Tombol CTA Compact */}
            <ScrollReveal delayClass="delay-200" className="w-full">
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <Link
                  href="/portfolio"
                  data-spider-say={SPIDER_HINTS.exploreProjects}
                  className="w-full sm:w-auto bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-500 hover:to-red-500 text-white font-black text-xs uppercase tracking-wider px-6 py-3 rounded-xl shadow-lg shadow-rose-600/50 hover:shadow-rose-500/80 border border-rose-400/40 hover:-translate-y-0.5 active:scale-95 flex items-center justify-center text-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                >
                  EXPLORE PROJECTS
                </Link>

                <a
                  href={CV_PDF_PATH}
                  download
                  data-spider-say={SPIDER_HINTS.downloadCv}
                  className="w-full sm:w-auto bg-[#0E1628] dark:bg-[#09090E] hover:bg-slate-800 border-2 border-rose-500/60 dark:border-slate-700 hover:border-blue-400 text-white font-black text-xs uppercase tracking-wider px-6 py-2.5 rounded-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 text-center shadow-lg shadow-blue-950/50 dark:shadow-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                >
                  <span>DOWNLOAD CV</span>
                  <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                </a>

                <a
                  href={createWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-spider-say={SPIDER_HINTS.contact}
                  className="w-full sm:w-auto bg-[#0E1628] dark:bg-[#09090E] hover:bg-slate-800 border-2 border-blue-500/50 dark:border-slate-700 hover:border-rose-400 text-white font-black text-xs uppercase tracking-wider px-6 py-2.5 rounded-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-95 text-center shadow-lg shadow-blue-950/50 dark:shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  CONTACT ME
                </a>
              </div>
            </ScrollReveal>

            {/* Social Links */}
            <ScrollReveal delayClass="delay-300" className="w-full">
              <div className="flex items-center justify-start space-x-5 mt-5 sm:mt-6 text-slate-300 text-[11px] font-black tracking-widest font-mono">
                <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 rounded">GITHUB</a>
                <span aria-hidden="true" className="text-rose-500">•</span>
                <a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded">LINKEDIN</a>
                <span aria-hidden="true" className="text-rose-500">•</span>
                <a href={EMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 rounded">EMAIL</a>
              </div>
            </ScrollReveal>
          </div>

          {/* Sisi Kanan: Spider-Man Hero Stance */}
          <div className="hidden lg:flex lg:col-span-5 justify-center items-center relative overflow-hidden py-2">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] h-[380px] sm:h-[420px] flex justify-center items-center">
              <div className="absolute inset-0 bg-gradient-to-r from-rose-600/20 via-blue-600/20 dark:via-slate-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="animate-spiderman-hero w-full flex justify-center items-center">
                <SpiderImage
                  lightSrc="/Spiderman.png"
                  darkSrc="/BlackSpider.png"
                  alt="Spider-Man Hero Stance"
                  preload
                  className="w-full max-w-[340px] sm:max-w-[380px] max-h-[58vh] object-contain drop-shadow-[0_15px_30px_rgba(225,29,72,0.4)] dark:drop-shadow-[0_15px_30px_rgba(255,255,255,0.15)]"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Current Focus Section */}
      <section aria-labelledby="current-focus-heading" className="py-8 sm:py-10 border-t border-rose-900/30 dark:border-slate-800/80">
        <div className="flex items-center justify-between gap-4 mb-10">
          <h2 id="current-focus-heading" className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Current Focus</span>
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-rose-500 dark:bg-slate-400"></span>
          </h2>
          <span className="text-[11px] font-black uppercase tracking-widest text-rose-300 dark:text-slate-400 font-mono">
            Learning &amp; Exploration
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CURRENT_FOCUS_ITEMS.map((item, index) => (
            <PeekCard
              key={item.title}
              side={index % 2 === 0 ? 'right' : 'left'}
              className="bg-gradient-to-br from-[#0F172A] via-[#1C0D1B] to-[#0D1527] dark:from-[#08080D] dark:via-[#12121A] dark:to-[#050508] p-5 rounded-2xl border border-rose-500/40 dark:border-slate-800 shadow-lg"
            >
              <h3 className="text-sm font-black text-white mb-1.5">{item.title}</h3>
              <p className="text-xs font-bold text-slate-300 leading-relaxed">{item.description}</p>
            </PeekCard>
          ))}
        </div>
      </section>
    </main>
  );
}
