"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ScrollReveal from "../components/ScrollReveal";
import TiltCard from "../components/TiltCard";
import TypewriterTitle from "../components/TypewriterTitle";
import { CERTIFICATIONS } from "@/data/certifications";
import type { CertificationItem } from "@/types/certifications";

export default function CertificationsPage() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null,
  );
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openModal = (
    cert: CertificationItem,
    trigger: HTMLButtonElement,
  ) => {
    triggerRef.current = trigger;
    setSelectedCert(cert);
  };

  const closeModal = () => {
    setSelectedCert(null);
  };

  useEffect(() => {
    if (!selectedCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedCert(null);
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [selectedCert]);

  return (
    <main className="max-w-6xl mx-auto px-6 py-8 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-tr from-rose-600/20 via-blue-600/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Header Section */}
      <ScrollReveal>
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-600/20 to-blue-600/20 border border-rose-500/40 px-4 py-1.5 rounded-full mb-3 shadow-md">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            <span className="text-[11px] font-black uppercase tracking-widest text-rose-300 font-mono">
              - My Certifications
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
                    <button
                      type="button"
                      onClick={(e) => openModal(cert, e.currentTarget)}
                      className="text-xs font-black text-blue-300 hover:text-rose-400 transition-colors underline cursor-pointer"
                    >
                      View Certificate
                    </button>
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

      {/* Certificate Preview Modal */}
      {selectedCert && selectedCert.image && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-[#0F172A] via-[#1C0D1B] to-[#0D1527] dark:from-[#08080D] dark:via-[#12121A] dark:to-[#050508] border-2 border-rose-500/70 dark:border-slate-700 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-rose-900/40 dark:border-slate-800">
              <div className="min-w-0">
                <h2
                  id="certificate-modal-title"
                  className="text-sm sm:text-base font-black text-white truncate"
                >
                  {selectedCert.title}
                </h2>
                <p className="text-[11px] font-bold text-rose-300 dark:text-slate-300 truncate">
                  {selectedCert.issuer} • {selectedCert.date}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close certificate preview"
                className="shrink-0 w-9 h-9 rounded-full bg-rose-600 hover:bg-rose-500 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-black text-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-[#080C16] flex items-center justify-center overflow-auto">
              <Image
                src={selectedCert.image}
                alt={selectedCert.title}
                width={1600}
                height={1200}
                unoptimized
                className="w-auto h-auto max-w-full max-h-[72vh] object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
