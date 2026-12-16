import Link from 'next/link';
import PixelSpider from './components/spider/PixelSpider';

export default function NotFound() {
  return (
    <main className="max-w-4xl mx-auto px-6 min-h-[70vh] flex flex-col items-center justify-center text-center pb-12 relative overflow-hidden">
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-80 h-80 bg-gradient-to-tr from-rose-600/20 via-blue-600/15 dark:from-slate-500/10 dark:via-slate-600/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Hanging Choukii */}
      <div
        aria-hidden="true"
        className="lost-spider flex flex-col items-center mb-8"
        data-legs="slow"
      >
        <div
          className="w-px h-24 sm:h-28"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, var(--spider-thread) 100%)',
          }}
        />
        <PixelSpider mood="dizzy" scale={6} />
      </div>

      {/* Error 404 Label */}
      <span className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest font-mono text-rose-300 dark:text-slate-300 bg-[#0E1628]/90 dark:bg-[#0B0B10]/90 border border-rose-500/45 dark:border-slate-700 px-4 py-1.5 rounded-full mb-4 shadow-md">
        <span
          aria-hidden="true"
          className="w-2 h-2 rounded-full bg-rose-500 dark:bg-slate-300"
        />
        Error 404
      </span>

      <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
        Lost in the web
      </h1>

      <p className="text-slate-300 dark:text-slate-400 text-sm sm:text-base font-bold max-w-md mb-8 leading-relaxed">
        Even Choukii couldn&apos;t find a thread leading here — the page may have moved or never existed.
      </p>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
        <Link
          href="/"
          className="w-full sm:w-auto bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-500 hover:to-red-500 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 dark:hover:from-slate-700 dark:hover:to-slate-800 text-white font-black text-xs uppercase tracking-wider px-7 py-3.5 rounded-xl shadow-lg shadow-rose-600/40 dark:shadow-none border border-rose-400/40 dark:border-slate-700 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
        >
          Back to Home
        </Link>

        <Link
          href="/portfolio"
          className="w-full sm:w-auto bg-[#0E1628] dark:bg-[#09090E] hover:bg-slate-800 border-2 border-rose-500/55 dark:border-slate-700 hover:border-blue-400 dark:hover:border-slate-500 text-white font-black text-xs uppercase tracking-wider px-7 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95 text-center shadow-md dark:shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
        >
          View Projects
        </Link>
      </div>
    </main>
  );
}
