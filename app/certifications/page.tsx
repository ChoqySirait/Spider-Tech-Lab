"use client";

import React from "react";
import ScrollReveal from "../components/ScrollReveal";
import TiltCard from "../components/TiltCard";
import TypewriterTitle from "../components/TypewriterTitle";
import { CERTIFICATIONS } from "@/data/certifications";

export default function CertificationsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-8 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-tr from-rose-600/20 via-blue-600/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Header Section */}
      <ScrollReveal>
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-600/20 to-blue-600/20 border border-rose-500/40 px-4 py-1.5 rounded-full mb-3 shadow-md">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            <span className="text-[11px] font-black uppercase tracking-widest text-rose-300 font-mono">
              - My Certification
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight min-h-[50px]">
            <TypewriterTitle text="Certifications & Badges" />
          </h1>
        </div>
      </ScrollReveal>

      {/* Grid Sertifikasi */}
      <ScrollReveal delayClass="delay-100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <TiltCard
              key={cert.id}
              className="bg-gradient-to-br from-[#0F172A] via-[#1C0D1B] to-[#0D1527] dark:from-[#08080D] dark:via-[#12121A] dark:to-[#050508] backdrop-blur-md p-7 rounded-3xl border-2 border-rose-500/50 dark:border-slate-800 shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-black uppercase tracking-wider text-rose-300 bg-[#0E1628] border border-rose-500/40 px-3.5 py-1 rounded-full font-mono shadow-xs">
                    {cert.date}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                </div>

                {cert.image && (
                  <a
                    href={cert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mb-4 overflow-hidden rounded-2xl border border-rose-500/40 bg-[#080C16] aspect-[4/3]"
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </a>
                )}

                <h2 className="text-lg font-black text-white mb-1 group-hover:text-rose-400 transition-colors">
                  {cert.title}
                </h2>

                <p className="text-xs font-black text-rose-300 mb-3">
                  {cert.issuer}
                </p>

                <p className="text-slate-200 text-xs sm:text-sm font-bold leading-relaxed mb-4">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-extrabold bg-[#172033] text-white px-2.5 py-1 rounded-md font-mono border border-rose-500/30"
                    >
                      #{skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-rose-900/40 flex flex-wrap items-center justify-between gap-2">
                {cert.credentialId ? (
                  <span className="text-[10px] font-mono font-black text-slate-400">
                    ID: {cert.credentialId}
                  </span>
                ) : (
                  <span className="text-[10px] font-mono font-bold text-slate-500">
                    Participation Record
                  </span>
                )}
                <div className="flex items-center gap-3 ml-auto">
                  {cert.image && (
                    <a
                      href={cert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-black text-blue-300 hover:text-rose-400 transition-colors underline"
                    >
                      View Certificate
                    </a>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-black text-rose-400 hover:text-blue-300 transition-colors underline"
                    >
                      Verify Credential
                    </a>
                  )}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </ScrollReveal>
    </main>
  );
}
