'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ABOUT_PROFILE, TECH_STACKS } from '@/data/about';
import { PORTFOLIO_PROJECTS } from '@/data/projects';
import { EXPERIENCES } from '@/data/experiences';
import {
  CONTACT_EMAIL,
  CV_PDF_PATH,
  EMAIL_COMPOSE_URL,
  GITHUB_PROFILE_URL,
  createWhatsAppUrl,
} from '@/lib/contact';
import { useTheme } from '../context/ThemeContext';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { SPIDER_NAME, sendSpider, setSpiderVisible } from '@/lib/spiderBuddy';

interface SpiderTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TerminalEntry {
  cmd?: string;
  output: string | React.ReactNode;
}

const COMMAND_LIST: Array<{ name: string; summary: string }> = [
  { name: 'help', summary: 'Show available commands.' },
  { name: 'whoami', summary: 'Show my profile and introduction.' },
  { name: 'skills', summary: 'List technical skills by category.' },
  { name: 'projects', summary: 'List portfolio projects and links.' },
  { name: 'experience', summary: 'Show campus organization and mentoring experience.' },
  { name: 'education', summary: 'Show education details.' },
  { name: 'resume', summary: 'Open or download my CV (PDF).' },
  { name: 'contact', summary: 'Show WhatsApp and email links.' },
  { name: 'github', summary: 'Open my GitHub profile.' },
  { name: 'theme', summary: 'Check the current theme.' },
  { name: 'theme toggle', summary: 'Switch between Classic Suit and Symbiote themes.' },
  { name: 'spider', summary: `Say hi to ${SPIDER_NAME} outside the terminal.` },
  { name: 'spider spin', summary: `Make ${SPIDER_NAME} spin wildly.` },
  { name: 'spider hide', summary: `Hide ${SPIDER_NAME} (saved across reloads).` },
  { name: 'spider show', summary: `Bring ${SPIDER_NAME} back.` },
  { name: 'clear', summary: 'Clear terminal output and session history.' },
  { name: 'exit', summary: 'Close this console.' },
];

const QUICK_COMMANDS = ['whoami', 'skills', 'projects', 'experience', 'resume', 'contact'] as const;

const INITIAL_HISTORY: TerminalEntry[] = [
  { output: 'Welcome to Spider-Tech Lab.' },
  { output: 'Explore my profile, projects, skills, and experience using the available commands.' },
  { output: 'Tip: press Ctrl + K (⌘ + K on Mac) anytime to open or close this console.' },
];

export default function SpiderTerminal({ isOpen, onClose }: SpiderTerminalProps) {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [inputCommand, setInputCommand] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>(INITIAL_HISTORY);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [draftInput, setDraftInput] = useState('');

  const bottomRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [history, prefersReducedMotion]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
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

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formatThemeLabel = (currentTheme: 'light' | 'dark') =>
    currentTheme === 'light' ? 'Classic Suit (Crimson & Navy)' : 'Symbiote (Obsidian & Silver)';

  const executeCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim().toLowerCase();
    setInputCommand('');
    setHistoryIndex(-1);
    setDraftInput('');

    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setCommandHistory([]);
      return;
    }

    setCommandHistory((prev) => (prev[prev.length - 1] === cmd ? prev : [...prev, cmd]));

    if (cmd === 'exit') {
      onClose();
      return;
    }

    let response: string | React.ReactNode;

    switch (cmd) {
      case 'help':
        response = (
          <div className="space-y-1.5 text-slate-300">
            <p className="text-rose-400 dark:text-slate-200 font-bold">AVAILABLE COMMANDS:</p>
            {COMMAND_LIST.map((item) => (
              <p key={item.name} className="break-words">
                <span className="text-emerald-400 font-bold">{item.name}</span> — {item.summary}
              </p>
            ))}
          </div>
        );
        break;

      case 'whoami':
        response = (
          <div className="space-y-1.5 text-slate-300">
            <p className="text-white font-bold">Choqy Pananda Sirait</p>
            <p className="text-rose-300 dark:text-slate-300">
              Information Systems Student · {ABOUT_PROFILE.institutionName}
            </p>
            <p>
              {ABOUT_PROFILE.educationPrefix}
              {ABOUT_PROFILE.institutionName}
              {ABOUT_PROFILE.educationSuffix}
            </p>
            <p>{ABOUT_PROFILE.bio}</p>
          </div>
        );
        break;

      case 'skills':
        response = (
          <div className="space-y-2 text-slate-300">
            <p className="text-rose-400 dark:text-slate-200 font-bold">TECHNICAL SKILLS:</p>
            {TECH_STACKS.map((group) => (
              <div key={group.category}>
                <p className="text-blue-300 dark:text-slate-200 font-bold">{group.category}:</p>
                <p className="break-words">{group.items.join(', ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        response = (
          <div className="space-y-2.5 text-slate-300">
            <p className="text-rose-400 dark:text-slate-200 font-bold">
              PORTFOLIO PROJECTS ({PORTFOLIO_PROJECTS.length}):
            </p>
            {PORTFOLIO_PROJECTS.map((project) => {
              const externalUrl = project.githubUrl ?? project.figmaUrl;
              return (
                <div key={project.id} className="border-l-2 border-rose-500/40 dark:border-slate-700 pl-3 space-y-0.5">
                  <p className="text-white font-bold">
                    [{project.id}] {project.title}
                  </p>
                  <p className="text-[11px] text-rose-300 dark:text-slate-400">{project.category}</p>
                  <p>{project.description}</p>
                  <div className="flex flex-wrap gap-3 pt-0.5 text-[11px]">
                    <Link
                      href="/portfolio"
                      onClick={onClose}
                      className="text-blue-300 hover:underline font-bold"
                    >
                      View in Portfolio →
                    </Link>
                    {externalUrl && (
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 hover:underline font-bold"
                      >
                        {project.linkType === 'figma' ? 'Figma Prototype ↗' : 'Repository ↗'}
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        );
        break;

      case 'experience':
        response = (
          <div className="space-y-2.5 text-slate-300">
            <p className="text-rose-400 dark:text-slate-200 font-bold">EXPERIENCE &amp; LEADERSHIP:</p>
            {EXPERIENCES.map((exp) => (
              <div key={`${exp.role}-${exp.period}`} className="border-l-2 border-rose-500/40 dark:border-slate-700 pl-3 space-y-0.5">
                <p className="text-white font-bold">{exp.role}</p>
                <p className="text-[11px] text-rose-300 dark:text-slate-400">
                  {exp.organization} · {exp.institution} ({exp.period})
                </p>
                <p>{exp.description}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'education':
        response = (
          <div className="space-y-1 text-slate-300">
            <p className="text-rose-400 dark:text-slate-200 font-bold">EDUCATION:</p>
            <p className="text-white font-bold">{ABOUT_PROFILE.institutionName}</p>
            <p>{ABOUT_PROFILE.bio}</p>
          </div>
        );
        break;

      case 'resume':
        response = (
          <div className="space-y-1.5 text-slate-300">
            <p className="text-rose-400 dark:text-slate-200 font-bold">CURRICULUM VITAE:</p>
            <div className="flex flex-wrap gap-4">
              <a
                href={CV_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:underline font-bold"
              >
                Open CV PDF ↗
              </a>
              <a
                href={CV_PDF_PATH}
                download
                className="text-emerald-400 hover:underline font-bold"
              >
                Download CV ↓
              </a>
            </div>
          </div>
        );
        break;

      case 'contact':
        response = (
          <div className="space-y-1.5 text-slate-300">
            <p className="text-rose-400 dark:text-slate-200 font-bold">DIRECT CONTACT:</p>
            <div className="flex flex-wrap gap-4">
              <a
                href={createWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline font-bold"
              >
                Chat on WhatsApp ↗
              </a>
              <a
                href={EMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:underline font-bold"
              >
                Email ({CONTACT_EMAIL}) ↗
              </a>
            </div>
          </div>
        );
        break;

      case 'github':
        window.open(GITHUB_PROFILE_URL, '_blank', 'noopener,noreferrer');
        response = (
          <p className="text-slate-300">
            Opening GitHub profile:{' '}
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-300 hover:underline font-bold"
            >
              {GITHUB_PROFILE_URL} ↗
            </a>
          </p>
        );
        break;

      case 'theme':
        response = `Active theme: ${formatThemeLabel(theme)}. Run "theme toggle" to switch.`;
        break;

      case 'theme toggle': {
        const nextTheme = theme === 'light' ? 'dark' : 'light';
        toggleTheme();
        response = `Switched theme to ${formatThemeLabel(nextTheme)}.`;
        break;
      }

      case 'spider':
      case 'spider hi':
        setSpiderVisible(true);
        window.setTimeout(() => {
          sendSpider({ type: 'say', text: 'Hello from outside the terminal! 👋' });
        }, 60);
        response = `${SPIDER_NAME} says hello from outside the terminal! 👋`;
        break;

      case 'spider spin':
        setSpiderVisible(true);
        window.setTimeout(() => {
          sendSpider({ type: 'spin' });
        }, 60);
        response = `Sent ${SPIDER_NAME} into a wild spin! 😵‍💫`;
        break;

      case 'spider hide':
        setSpiderVisible(false);
        response = `${SPIDER_NAME} tucked away into the shadows. Type "spider show" to bring them back.`;
        break;

      case 'spider show':
        setSpiderVisible(true);
        response = `${SPIDER_NAME} dropped back in! 🕷️`;
        break;

      default:
        response = `Command not found: "${cmd}". Type "help" to see available commands.`;
        break;
    }

    setHistory((prev) => [...prev, { cmd, output: response }]);
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(inputCommand);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      if (commandHistory.length === 0) return;
      e.preventDefault();
      if (historyIndex === -1) {
        setDraftInput(inputCommand);
        const nextIdx = commandHistory.length - 1;
        setHistoryIndex(nextIdx);
        setInputCommand(commandHistory[nextIdx]);
      } else if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputCommand(commandHistory[nextIdx]);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      if (historyIndex === -1) return;
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInputCommand(commandHistory[nextIdx]);
      } else {
        setHistoryIndex(-1);
        setInputCommand(draftInput);
      }
      return;
    }

    if (e.key === 'Tab') {
      const partial = inputCommand.trim().toLowerCase();
      if (!partial) return;

      const matches = COMMAND_LIST.map((c) => c.name).filter((name) => name.startsWith(partial));
      if (matches.length === 0) return;

      e.preventDefault();
      if (matches.length === 1) {
        setInputCommand(matches[0]);
      } else {
        setHistory((prev) => [
          ...prev,
          { output: `Suggestions: ${matches.join(', ')}` },
        ]);
      }
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="spider-terminal-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-rose-600/40 dark:border-slate-700 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden font-mono text-xs text-slate-200"
      >
        {/* Header Modal Console */}
        <div className="bg-slate-950 px-4 py-3 border-b border-rose-900/40 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span aria-hidden="true" className="w-3 h-3 rounded-full bg-rose-600 inline-block"></span>
            <span aria-hidden="true" className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
            <span aria-hidden="true" className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
            <span id="spider-terminal-title" className="ml-2 text-slate-400 text-[11px] font-bold">peter@tech-lab:~</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="text-slate-400 hover:text-white font-bold transition-colors cursor-pointer px-1.5 py-0.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            ✕
          </button>
        </div>

        {/* Quick Commands */}
        <div className="bg-slate-950/95 px-4 py-2.5 border-b border-rose-900/30 dark:border-slate-800 flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] text-slate-400 font-bold mr-1">QUICK:</span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-900 hover:bg-rose-600/30 dark:hover:bg-slate-800 text-rose-300 dark:text-slate-200 border border-rose-500/30 dark:border-slate-700 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output Console History */}
        <div
          aria-live="polite"
          className="p-4 h-80 overflow-y-auto space-y-3 bg-slate-950/90"
        >
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1 break-words">
              {item.cmd && (
                <div className="flex items-center space-x-2 text-rose-400 dark:text-slate-300">
                  <span>spider-web:~$</span>
                  <span className="text-white font-bold">{item.cmd}</span>
                </div>
              )}
              <div className="text-slate-300 leading-relaxed">{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar Terminal */}
        <form onSubmit={handleCommandSubmit} className="bg-slate-950 border-t border-rose-900/40 dark:border-slate-800 p-3 flex items-center space-x-2">
          <span className="text-rose-500 dark:text-slate-400 font-bold shrink-0">spider-web:~$</span>
          <input
            ref={inputRef}
            type="text"
            aria-label="Terminal command input"
            value={inputCommand}
            onChange={(e) => setInputCommand(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder='Type "help" (Tab to autocomplete, ↑/↓ history)...'
            className="w-full bg-transparent text-white focus:outline-none font-mono text-xs"
          />
        </form>
      </div>
    </div>
  );
}
