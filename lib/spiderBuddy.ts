'use client';

import { useSyncExternalStore } from 'react';

export const SPIDER_NAME = 'Choukii';

export type SpiderCommand =
  | { type: 'say'; text: string }
  | { type: 'poke' }
  | { type: 'spin' };

const SPIDER_EVENT_NAME = 'spider-buddy';
const SPIDER_STORAGE_KEY = 'spider-buddy';

const visibilityListeners = new Set<() => void>();

function emitVisibilityChange() {
  visibilityListeners.forEach((listener) => listener());
}

function subscribeVisibility(listener: () => void) {
  visibilityListeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === SPIDER_STORAGE_KEY) {
      listener();
    }
  };

  window.addEventListener('storage', handleStorage);

  return () => {
    visibilityListeners.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
}

function getVisibilitySnapshot(): boolean {
  try {
    return localStorage.getItem(SPIDER_STORAGE_KEY) !== 'hidden';
  } catch {
    return true;
  }
}

function getServerVisibilitySnapshot(): boolean {
  return false;
}

/** Sends a command to the active Choukii instance via CustomEvent. */
export function sendSpider(cmd: SpiderCommand): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<SpiderCommand>(SPIDER_EVENT_NAME, { detail: cmd }));
}

/** Subscribes to Choukii commands and returns an unsubscribe cleanup function. */
export function onSpiderCommand(handler: (cmd: SpiderCommand) => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const listener = (event: Event) => {
    const customEvent = event as CustomEvent<SpiderCommand>;
    if (customEvent.detail) {
      handler(customEvent.detail);
    }
  };

  window.addEventListener(SPIDER_EVENT_NAME, listener);
  return () => window.removeEventListener(SPIDER_EVENT_NAME, listener);
}

/** Persists Choukii visibility in localStorage and notifies subscribers. */
export function setSpiderVisible(visible: boolean): void {
  try {
    localStorage.setItem(SPIDER_STORAGE_KEY, visible ? 'visible' : 'hidden');
  } catch {
    // Ignore storage write failures in restricted environments.
  }
  emitVisibilityChange();
}

/** Reactive visibility hook backed by useSyncExternalStore (false on SSR). */
export function useSpiderVisible(): boolean {
  return useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    getServerVisibilitySnapshot,
  );
}

export const ROUTE_GREETINGS: Record<string, string> = {
  '/': "Hi, I'm Choukii! Drag me, poke me, or just scroll — I'll tag along.",
  '/about': "Curious about the human behind the web? Let's take a look!",
  '/portfolio': 'Freshly spun projects ahead! Hover or click to inspect the craft.',
  '/resume': 'Experience, skills, and a shiny PDF — all neatly woven right here.',
  '/certifications': 'Badges and certificates collected along the journey!',
  '/contact': "Want to collaborate? Drop a message — I'll pass it straight to Choqy.",
};

export const POKE_LINES: readonly string[] = [
  'Hey! That tickles! 🕷️',
  'Tip: Open the [>_] terminal and type "spider" to say hi!',
  'Try toggling the suit theme in the navbar — I change outfits too!',
  'Grab me and fling me around! My thread is stronger than it looks.',
  '8 legs, 0 bugs… okay, maybe a few features.',
  'Tip: Type "spider spin" in the [>_] terminal if you want to make me dizzy.',
  'Did you spot my cousin peeking over the Current Focus cards?',
  'Focus me and use arrow keys to swing or yo-yo!',
  'Need some quiet? Type "spider hide" in the [>_] terminal anytime.',
];

export const FLEE_LINES: readonly string[] = [
  "Okay okay, I'm moving! 🏃",
  'Personal space, please! 🕸️',
  'Nope. Relocating.',
];

export const BOTTOM_LINE = "You made it to the bottom! Let's build something together →";

export const SPIDER_HINTS = {
  exploreProjects: 'Check out the projects — SecurAI and SIFITE are my favorites!',
  downloadCv: 'Grab the full CV PDF right here — freshly pressed!',
  contact: 'Got an idea or role? Reach out and say hi to Choqy!',
  terminal: 'Psst… open the terminal or press Ctrl + K for spider commands!',
  projectDetails: 'Click to inspect the architecture, impact, and links!',
  whatsapp: 'Straight to WhatsApp — Choqy usually replies within 24 hours!',
  copyEmail: 'One click to copy the email straight to your clipboard!',
} as const;
