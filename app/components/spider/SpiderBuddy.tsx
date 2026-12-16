'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import PixelSpider, { SPRITE_H, SPRITE_W, type SpiderMood } from './PixelSpider';
import { useTheme } from '@/app/context/ThemeContext';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import {
  BOTTOM_LINE,
  FLEE_LINES,
  POKE_LINES,
  ROUTE_GREETINGS,
  SPIDER_NAME,
  onSpiderCommand,
  useSpiderVisible,
} from '@/lib/spiderBuddy';

const MOBILE_QUERY = '(max-width: 767px)';
const FINE_POINTER_QUERY = '(pointer: fine)';

function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}
const getMobileSnapshot = () => window.matchMedia(MOBILE_QUERY).matches;
const getMobileServerSnapshot = () => false;

function subscribeFinePointer(cb: () => void) {
  const mq = window.matchMedia(FINE_POINTER_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}
const getFinePointerSnapshot = () => window.matchMedia(FINE_POINTER_QUERY).matches;
const getFinePointerServerSnapshot = () => true;

const greetedRoutes = new Set<string>();

interface WebShot {
  start: number;
  tx: number;
  ty: number;
}

interface PhysicsState {
  theta: number;
  omega: number;
  len: number;
  lenV: number;
  targetLen: number;
  anchorX: number;
  anchorTarget: number;
  anchorV: number;
  maxSpeed: number;
  nextRoam: number;
  pointerDown: boolean;
  pointerId: number | null;
  dragging: boolean;
  justDragged: boolean;
  downX: number;
  downY: number;
  dragPrevX: number;
  dragPrevY: number;
  dragPrevT: number;
  dragVx: number;
  dragVy: number;
  px: number;
  py: number;
  pSpeed: number;
  lastPMove: number;
  lastActivity: number;
  sleeping: boolean;
  dizzy: number;
  lastDodge: number;
  bottomSaid: boolean;
  web: WebShot | null;
  kick: number;
  lenKick: number;
  cx: number;
  cy: number;
  pokeTimes: number[];
  pokeIndex: number;
  fleeIndex: number;
  lastScrollY: number;
  lastPupilX: number;
  lastPupilY: number;
  lastPupilsEl: SVGGElement | null;
  lastLegs: string;
  lastSense: boolean;
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, summary, [role="button"], [role="dialog"]';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

interface SafeRange {
  min: number;
  max: number;
}

interface SafeLayout {
  ranges: SafeRange[];
  hasGutters: boolean;
  minX: number;
  maxX: number;
}

function getSafeLayout(vw: number, spriteW: number, isMobile: boolean): SafeLayout {
  const margin = spriteW / 2 + (isMobile ? 8 : 16);
  const minX = margin;
  const maxX = Math.max(margin, vw - margin);
  const pad = spriteW / 2 + 10;

  const mainEl =
    document.querySelector<HTMLElement>('#main-content main') ??
    document.querySelector<HTMLElement>('main');

  const ranges: SafeRange[] = [];

  if (mainEl) {
    const rect = mainEl.getBoundingClientRect();
    const styles = window.getComputedStyle(mainEl);
    const padLeft = parseFloat(styles.paddingLeft) || 0;
    const padRight = parseFloat(styles.paddingRight) || 0;
    const contentLeft = rect.left + padLeft;
    const contentRight = rect.right - padRight;

    const leftMax = contentLeft - pad;
    if (leftMax >= minX) {
      ranges.push({ min: minX, max: Math.min(maxX, leftMax) });
    }

    const rightMin = contentRight + pad;
    if (rightMin <= maxX) {
      ranges.push({ min: Math.max(minX, rightMin), max: maxX });
    }
  }

  if (ranges.length > 0) {
    return { ranges, hasGutters: true, minX, maxX };
  }

  return {
    ranges: [
      { min: minX, max: minX },
      { min: maxX, max: maxX },
    ],
    hasGutters: false,
    minX,
    maxX,
  };
}

function nearestSafeX(x: number, layout: SafeLayout): number {
  let best = clamp(x, layout.minX, layout.maxX);
  let bestDist = Infinity;

  for (const r of layout.ranges) {
    const candidate = clamp(x, r.min, r.max);
    const dist = Math.abs(candidate - x);
    if (dist < bestDist) {
      bestDist = dist;
      best = candidate;
    }
  }

  return best;
}

function pickSafeTarget(
  currentX: number,
  layout: SafeLayout,
  preferOpposite = false,
): number {
  const { ranges } = layout;
  if (ranges.length === 0) return layout.maxX;

  let pool = ranges;
  if (ranges.length > 1) {
    const currentIndex = ranges.findIndex(
      (r) => currentX >= r.min - 4 && currentX <= r.max + 4,
    );
    if (preferOpposite && currentIndex !== -1) {
      pool = ranges.filter((_, idx) => idx !== currentIndex);
    } else if (currentIndex !== -1 && Math.random() < 0.78) {
      pool = ranges.filter((_, idx) => idx !== currentIndex);
    }
  }

  const chosen = pool[Math.floor(Math.random() * pool.length)];
  const span = chosen.max - chosen.min;
  if (span <= 2) return chosen.min;

  for (let i = 0; i < 8; i += 1) {
    const candidate = chosen.min + Math.random() * span;
    if (Math.abs(candidate - currentX) >= Math.min(24, span * 0.5)) {
      return candidate;
    }
  }

  return chosen.min + Math.random() * span;
}

function createInitialPhysics(): PhysicsState {
  return {
    theta: 0,
    omega: 0,
    len: 12,
    lenV: 0,
    targetLen: 104,
    anchorX: 0,
    anchorTarget: 0,
    anchorV: 0,
    maxSpeed: 240,
    nextRoam: 0,
    pointerDown: false,
    pointerId: null,
    dragging: false,
    justDragged: false,
    downX: 0,
    downY: 0,
    dragPrevX: 0,
    dragPrevY: 0,
    dragPrevT: 0,
    dragVx: 0,
    dragVy: 0,
    px: 0,
    py: 0,
    pSpeed: 0,
    lastPMove: 0,
    lastActivity: 0,
    sleeping: false,
    dizzy: 0,
    lastDodge: 0,
    bottomSaid: false,
    web: null,
    kick: 0,
    lenKick: 0,
    cx: 0,
    cy: 120,
    pokeTimes: [],
    pokeIndex: 0,
    fleeIndex: 0,
    lastScrollY: 0,
    lastPupilX: 99,
    lastPupilY: 99,
    lastPupilsEl: null,
    lastLegs: 'slow',
    lastSense: false,
  };
}

function SpiderBuddyInner() {
  const pathname = usePathname();
  const { theme } = useTheme();
  const prefersReducedMotion = usePrefersReducedMotion();

  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getMobileServerSnapshot,
  );
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot,
  );

  const scale = isMobile ? 2.2 : 3;
  const spriteW = SPRITE_W * scale;
  const spriteH = SPRITE_H * scale;

  const [mood, setMood] = useState<SpiderMood>('idle');
  const [bubbleText, setBubbleText] = useState('');
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [suitSwap, setSuitSwap] = useState(false);

  const anchorRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const spriteWrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const senseRef = useRef<HTMLSpanElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const webLineRef = useRef<SVGLineElement>(null);
  const webSplatRef = useRef<SVGGElement>(null);

  const physRef = useRef<PhysicsState>(createInitialPhysics());

  const moodRef = useRef<SpiderMood>('idle');
  const bubbleOpenRef = useRef(false);
  const moodTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suitSwapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const justDraggedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevThemeRef = useRef(theme);

  const setMoodSafe = useCallback((next: SpiderMood) => {
    moodRef.current = next;
    setMood(next);
  }, []);

  const flashMood = useCallback(
    (next: SpiderMood, durationMs: number) => {
      if (moodTimerRef.current) {
        clearTimeout(moodTimerRef.current);
        moodTimerRef.current = null;
      }
      setMoodSafe(next);
      moodTimerRef.current = setTimeout(() => {
        moodTimerRef.current = null;
        const s = physRef.current;
        if (s?.sleeping) {
          setMoodSafe('sleep');
        } else if (!s?.dragging) {
          setMoodSafe('idle');
        }
      }, durationMs);
    },
    [setMoodSafe],
  );

  const positionBubbleNow = useCallback(() => {
    const bubbleEl = bubbleRef.current;
    const s = physRef.current;
    if (!bubbleEl || !s) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const bw = bubbleEl.offsetWidth || 180;
    const bh = bubbleEl.offsetHeight || 42;

    const rawX = s.cx > vw / 2 ? s.cx - spriteW / 2 - bw - 12 : s.cx + spriteW / 2 + 12;
    const bx = clamp(rawX, 10, Math.max(10, vw - bw - 10));
    const minY = 100;
    const maxY = Math.max(minY, vh - 60 - bh);
    const by = clamp(s.cy - bh / 2, minY, maxY);

    bubbleEl.style.transform = `translate3d(${bx}px, ${by}px, 0)`;
  }, [spriteW]);

  const say = useCallback(
    (text: string) => {
      if (bubbleTimerRef.current) {
        clearTimeout(bubbleTimerRef.current);
        bubbleTimerRef.current = null;
      }
      setBubbleText(text);
      setBubbleOpen(true);
      bubbleOpenRef.current = true;
      window.requestAnimationFrame(() => positionBubbleNow());
      bubbleTimerRef.current = setTimeout(() => {
        bubbleTimerRef.current = null;
        setBubbleOpen(false);
        bubbleOpenRef.current = false;
      }, 4200);
    },
    [positionBubbleNow],
  );

  const wakeUp = useCallback(
    (withBounce = true) => {
      const s = physRef.current;
      if (!s) return;
      s.lastActivity = performance.now();
      if (s.sleeping) {
        s.sleeping = false;
        if (withBounce && !prefersReducedMotion) {
          s.lenKick -= 120;
          s.kick += (Math.random() > 0.5 ? 1 : -1) * 0.9;
        }
        flashMood('surprised', 650);
      }
    },
    [flashMood, prefersReducedMotion],
  );

  const triggerPoke = useCallback(() => {
    const s = physRef.current;
    if (!s) return;

    const now = performance.now();
    wakeUp(false);

    if (!prefersReducedMotion) {
      s.kick += (Math.random() > 0.5 ? 1 : -1) * (2.2 + Math.random() * 1.4);
      s.lenKick += 220;
    }

    s.pokeTimes = s.pokeTimes.filter((t) => now - t < 5000);
    s.pokeTimes.push(now);

    if (s.pokeTimes.length >= 3 && !prefersReducedMotion) {
      s.pokeTimes = [];
      const layout = getSafeLayout(window.innerWidth, spriteW, isMobile);
      s.anchorTarget = pickSafeTarget(s.anchorX, layout, true);
      s.maxSpeed = 620;
      s.nextRoam = now + 8000 + Math.random() * 4000;

      const line = FLEE_LINES[s.fleeIndex % FLEE_LINES.length];
      s.fleeIndex += 1;
      flashMood('surprised', 1200);
      say(line);
      return;
    }

    const line = POKE_LINES[s.pokeIndex % POKE_LINES.length];
    s.pokeIndex += 1;
    flashMood('happy', 1100);
    say(line);
  }, [flashMood, isMobile, prefersReducedMotion, say, spriteW, wakeUp]);

  // Clean up standalone timers on unmount
  useEffect(() => {
    return () => {
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      if (suitSwapTimerRef.current) clearTimeout(suitSwapTimerRef.current);
      if (justDraggedTimerRef.current) clearTimeout(justDraggedTimerRef.current);
    };
  }, []);

  // Main physics, rAF loop, scroll, pointer, and web-shooting listeners
  useEffect(() => {
    const s = physRef.current;
    if (!s) return;

    const baseLen = isMobile ? 82 : 104;
    const scrollFactor = isMobile ? 0.36 : 0.42;

    const computeScrollTarget = () => {
      const vh = window.innerHeight;
      const layout = getSafeLayout(window.innerWidth, spriteW, isMobile);
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      const progress = maxScroll > 0 ? clamp(window.scrollY / maxScroll, 0, 1) : 0;
      const target = layout.hasGutters
        ? baseLen + progress * vh * scrollFactor
        : 82;
      return {
        progress,
        maxScroll,
        target,
      };
    };

    const nowInit = performance.now();
    const initLayout = getSafeLayout(window.innerWidth, spriteW, isMobile);
    if (s.anchorX === 0) {
      s.anchorX = nearestSafeX(initLayout.maxX, initLayout);
      s.anchorTarget = s.anchorX;
    } else {
      s.anchorX = nearestSafeX(s.anchorX, initLayout);
      s.anchorTarget = nearestSafeX(s.anchorTarget, initLayout);
    }

    const initScroll = computeScrollTarget();
    s.targetLen = prefersReducedMotion ? (initLayout.hasGutters ? baseLen : 82) : initScroll.target;
    if (prefersReducedMotion) {
      s.len = s.targetLen;
      s.lenV = 0;
      s.theta = 0;
      s.omega = 0;
      s.anchorV = 0;
      s.anchorTarget = s.anchorX;
      s.web = null;
    }
    s.lastScrollY = window.scrollY;
    s.lastActivity = nowInit;
    s.nextRoam = nowInit + 6000 + Math.random() * 4500;

    const writeTransforms = () => {
      const R = s.len + spriteH / 2;
      s.cx = s.anchorX + R * Math.sin(s.theta);
      s.cy = R * Math.cos(s.theta);

      if (anchorRef.current) {
        anchorRef.current.style.transform = `translate3d(${s.anchorX - spriteW / 2}px, 0, 0)`;
      }
      if (rigRef.current) {
        rigRef.current.style.transform = `rotate(${-s.theta}rad)`;
      }
      if (threadRef.current) {
        threadRef.current.style.height = `${Math.max(0, s.len)}px`;
      }
      if (spriteWrapRef.current) {
        const tilt = prefersReducedMotion ? 0 : clamp(s.omega * 0.04, -0.35, 0.35);
        spriteWrapRef.current.style.transform = `translate3d(0, ${s.len}px, 0) rotate(${tilt}rad)`;
      }
    };

    writeTransforms();

    if (prefersReducedMotion) {
      if (buttonRef.current) {
        buttonRef.current.dataset.legs = 'still';
        s.lastLegs = 'still';
      }
      if (senseRef.current) {
        senseRef.current.dataset.sense = 'false';
        s.lastSense = false;
      }

      const handleResizeReduced = () => {
        const layout = getSafeLayout(window.innerWidth, spriteW, isMobile);
        s.anchorX = nearestSafeX(layout.maxX, layout);
        s.anchorTarget = s.anchorX;
        s.len = layout.hasGutters ? baseLen : 82;
        s.targetLen = s.len;
        writeTransforms();
        if (bubbleOpenRef.current) positionBubbleNow();
      };

      const handleScrollReduced = () => {
        const info = computeScrollTarget();
        if (info.maxScroll > 120 && info.progress > 0.985 && !s.bottomSaid) {
          s.bottomSaid = true;
          say(BOTTOM_LINE);
          flashMood('happy', 1200);
        }
      };

      window.addEventListener('resize', handleResizeReduced, { passive: true });
      window.addEventListener('scroll', handleScrollReduced, { passive: true });
      return () => {
        window.removeEventListener('resize', handleResizeReduced);
        window.removeEventListener('scroll', handleScrollReduced);
      };
    }

    const handlePointerActivity = (e: PointerEvent) => {
      const now = performance.now();
      const dtMs = now - s.lastPMove;
      if (s.lastPMove > 0 && dtMs > 0 && dtMs < 200) {
        const dist = Math.hypot(e.clientX - s.px, e.clientY - s.py);
        const speed = (dist / dtMs) * 1000;
        s.pSpeed = s.pSpeed * 0.4 + speed * 0.6;
      } else {
        s.pSpeed = 0;
      }
      s.px = e.clientX;
      s.py = e.clientY;
      s.lastPMove = now;
      wakeUp();
    };

    const handleScroll = () => {
      const info = computeScrollTarget();
      s.targetLen = info.target;
      const dy = window.scrollY - s.lastScrollY;
      s.lastScrollY = window.scrollY;
      if (Math.abs(dy) > 1) {
        s.kick += clamp(dy * 0.008, -1.2, 1.2);
      }
      wakeUp();

      if (info.maxScroll > 120 && info.progress > 0.985 && !s.bottomSaid) {
        s.bottomSaid = true;
        say(BOTTOM_LINE);
        flashMood('happy', 1200);
      }
    };

    const handleGlobalKey = () => {
      wakeUp();
    };

    const handleWindowClick = (e: MouseEvent) => {
      if (s.justDragged) return;
      const target = e.target as Element | null;
      if (!target) return;
      if (buttonRef.current && buttonRef.current.contains(target)) return;
      if (target.closest(INTERACTIVE_SELECTOR)) return;

      const selection = window.getSelection();
      if (selection && selection.toString().trim().length > 0) return;

      wakeUp();
      s.web = {
        start: performance.now(),
        tx: e.clientX,
        ty: e.clientY,
      };
      const dir = e.clientX >= s.cx ? 1 : -1;
      s.kick += dir * 1.4;
      s.lenKick += 65;
    };

    const handleResize = () => {
      const layout = getSafeLayout(window.innerWidth, spriteW, isMobile);
      s.anchorX = nearestSafeX(s.anchorX, layout);
      s.anchorTarget = nearestSafeX(s.anchorTarget, layout);
      s.targetLen = computeScrollTarget().target;
    };

    window.addEventListener('pointermove', handlePointerActivity, { passive: true });
    window.addEventListener('pointerdown', handlePointerActivity, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleGlobalKey, { passive: true });
    window.addEventListener('click', handleWindowClick);
    window.addEventListener('resize', handleResize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const margin = spriteW / 2 + (isMobile ? 8 : 16);
      const maxAnchorX = Math.max(margin, vw - margin);

      // 1. Roaming scheduler (safe gutters only)
      if (!s.sleeping && !s.dragging && now >= s.nextRoam) {
        const layout = getSafeLayout(vw, spriteW, isMobile);
        s.anchorTarget = pickSafeTarget(s.anchorX, layout);
        s.maxSpeed = 240;
        s.nextRoam = now + 6000 + Math.random() * 4500;
      }

      // Anchor kinematics (accel limited ±1400 px/s², speed limited by maxSpeed)
      let pivotAcc = 0;
      if (!s.dragging) {
        const dist = s.anchorTarget - s.anchorX;
        const maxAccel = 1400;
        if (Math.abs(dist) < 0.75 && Math.abs(s.anchorV) < 6) {
          pivotAcc = -s.anchorV / dt;
          s.anchorX = s.anchorTarget;
          s.anchorV = 0;
        } else {
          const brakeV = Math.sqrt(2 * maxAccel * Math.abs(dist));
          const desiredV = Math.sign(dist) * Math.min(s.maxSpeed, brakeV);
          const dv = clamp(desiredV - s.anchorV, -maxAccel * dt, maxAccel * dt);
          const prevV = s.anchorV;
          s.anchorV += dv;
          s.anchorX = clamp(s.anchorX + s.anchorV * dt, margin, maxAnchorX);
          pivotAcc = (s.anchorV - prevV) / dt;
        }
      } else {
        s.anchorV = 0;
      }

      // Apply pending impulses
      if (s.kick !== 0) {
        s.omega += s.kick;
        s.kick = 0;
      }
      if (s.lenKick !== 0) {
        s.lenV += s.lenKick;
        s.lenKick = 0;
      }

      const walking = Math.abs(s.anchorV) > 25;

      // 2 & 3. Pendulum & thread spring
      if (!s.dragging) {
        const R = Math.max(60, s.len + spriteH / 2);
        const alpha =
          -(2600 / R) * Math.sin(s.theta) -
          (pivotAcc / R) * Math.cos(s.theta) -
          1.5 * s.omega;
        s.omega += alpha * dt;
        s.theta += s.omega * dt;

        const desiredLen = walking ? Math.min(s.targetLen * 0.55, 58) : s.targetLen;
        const lenAcc = 90 * (desiredLen - s.len) - 9 * s.lenV;
        s.lenV += lenAcc * dt;
        s.len = Math.max(10, s.len + s.lenV * dt);
      }

      // 5. Screen edge bounce
      const RNow = Math.max(60, s.len + spriteH / 2);
      const minCx = spriteW / 2 + 4;
      const maxCx = Math.max(minCx, vw - spriteW / 2 - 4);
      let cx = s.anchorX + RNow * Math.sin(s.theta);

      if (cx < minCx || cx > maxCx) {
        const clampedCx = clamp(cx, minCx, maxCx);
        const sinTheta = clamp((clampedCx - s.anchorX) / RNow, -1, 1);
        s.theta = Math.asin(sinTheta);
        const impact = Math.abs(s.omega * RNow);
        s.omega *= -0.45;
        if (impact > 520 && !s.dragging) {
          flashMood('dizzy', 900);
        }
        cx = clampedCx;
      }

      s.theta = clamp(s.theta, -2.6, 2.6);

      // 6. Dizzy accumulator
      s.dizzy = s.dizzy * Math.exp(-0.9 * dt) + Math.abs(s.omega) * dt;
      if (s.dizzy > 7 && !s.dragging) {
        s.dizzy = 0;
        flashMood('dizzy', 1800);
        say('Whoa… the whole web is spinning 😵‍💫');
      }

      // 7. Write DOM transforms
      writeTransforms();

      // 8. Eyes tracking pointer (or screen center before first pointer event)
      const pupilsEl = pupilsRef.current;
      if (pupilsEl) {
        const lookX = s.lastPMove > 0 ? s.px : vw / 2;
        const lookY = s.lastPMove > 0 ? s.py : vh / 2;
        const dx = lookX - s.cx;
        const dy = lookY - s.cy;
        const ox = dx < -24 ? -1 : dx > 24 ? 1 : 0;
        const oy = dy > 24 ? 1 : 0;

        if (ox !== s.lastPupilX || oy !== s.lastPupilY || pupilsEl !== s.lastPupilsEl) {
          pupilsEl.setAttribute('transform', `translate(${ox}, ${oy})`);
          s.lastPupilX = ox;
          s.lastPupilY = oy;
          s.lastPupilsEl = pupilsEl;
        }
      }

      // 9. Spider-sense & dodge (fine pointer / mouse only)
      if (finePointer && s.lastPMove > 0) {
        const pointerFresh = now - s.lastPMove < 2500;
        const pDist = Math.hypot(s.px - s.cx, s.py - s.cy);
        const senseActive = pointerFresh && pDist < 140 && !s.dragging && !s.sleeping;

        if (senseRef.current && senseActive !== s.lastSense) {
          senseRef.current.dataset.sense = senseActive ? 'true' : 'false';
          s.lastSense = senseActive;
        }

        if (
          pointerFresh &&
          !s.dragging &&
          !s.sleeping &&
          s.pSpeed > 1800 &&
          pDist < 110 &&
          now - s.lastDodge > 1400
        ) {
          s.lastDodge = now;
          const awayDir = s.cx >= s.px ? 1 : -1;
          s.kick += awayDir * (3.2 + Math.random() * 1.2);
          s.lenKick -= 140;
          flashMood('surprised', 700);
        }

        // Decay pointer speed smoothly when stationary
        if (now - s.lastPMove > 80) {
          s.pSpeed *= 0.8;
        }
      } else if (senseRef.current && s.lastSense) {
        senseRef.current.dataset.sense = 'false';
        s.lastSense = false;
      }

      // 10. Legs animation state
      const legMode = s.sleeping
        ? 'still'
        : s.dragging || walking || Math.abs(s.omega) > 0.7 || Math.abs(s.lenV) > 65
          ? 'fast'
          : 'slow';
      if (buttonRef.current && legMode !== s.lastLegs) {
        buttonRef.current.dataset.legs = legMode;
        s.lastLegs = legMode;
      }

      // 11. Sleep after 25s inactivity
      if (!s.sleeping && !s.dragging && now - s.lastActivity > 25000) {
        s.sleeping = true;
        setMoodSafe('sleep');
      }

      // 12. Speech bubble position
      if (bubbleOpenRef.current) {
        positionBubbleNow();
      }

      // 13. Web shot overlay animation (480ms)
      const lineEl = webLineRef.current;
      const splatEl = webSplatRef.current;
      if (s.web && lineEl && splatEl) {
        const p = (now - s.web.start) / 480;
        if (p >= 1) {
          lineEl.setAttribute('opacity', '0');
          splatEl.setAttribute('opacity', '0');
          s.web = null;
        } else {
          const shootT = Math.min(1, p / 0.28);
          const fade = p > 0.55 ? 1 - (p - 0.55) / 0.45 : 1;
          const x2 = s.cx + (s.web.tx - s.cx) * shootT;
          const y2 = s.cy + (s.web.ty - s.cy) * shootT;

          lineEl.setAttribute('x1', `${s.cx}`);
          lineEl.setAttribute('y1', `${s.cy}`);
          lineEl.setAttribute('x2', `${x2}`);
          lineEl.setAttribute('y2', `${y2}`);
          lineEl.setAttribute('opacity', `${fade * 0.9}`);

          if (p >= 0.22) {
            const splatGrow = Math.min(1, (p - 0.22) / 0.16);
            const splatScale = 0.4 + 0.6 * splatGrow;
            splatEl.setAttribute(
              'transform',
              `translate(${s.web.tx}, ${s.web.ty}) scale(${splatScale})`,
            );
            splatEl.setAttribute('opacity', `${fade * 0.85}`);
          } else {
            splatEl.setAttribute('opacity', '0');
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerActivity);
      window.removeEventListener('pointerdown', handlePointerActivity);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleGlobalKey);
      window.removeEventListener('click', handleWindowClick);
      window.removeEventListener('resize', handleResize);
    };
  }, [
    finePointer,
    flashMood,
    isMobile,
    positionBubbleNow,
    prefersReducedMotion,
    say,
    setMoodSafe,
    spriteH,
    spriteW,
    wakeUp,
  ]);

  // Random blink every 2.2 - 6.2s for 130ms when idle
  useEffect(() => {
    if (prefersReducedMotion) return;

    let scheduleTimer: ReturnType<typeof setTimeout> | null = null;
    let blinkEndTimer: ReturnType<typeof setTimeout> | null = null;
    let cancelled = false;

    const scheduleNextBlink = () => {
      const delay = 2200 + Math.random() * 4000;
      scheduleTimer = setTimeout(() => {
        if (cancelled) return;
        const s = physRef.current;
        if (moodRef.current === 'idle' && s && !s.sleeping && !s.dragging) {
          setMoodSafe('blink');
          blinkEndTimer = setTimeout(() => {
            if (!cancelled && moodRef.current === 'blink') {
              setMoodSafe('idle');
            }
          }, 130);
        }
        scheduleNextBlink();
      }, delay);
    };

    scheduleNextBlink();

    return () => {
      cancelled = true;
      if (scheduleTimer) clearTimeout(scheduleTimer);
      if (blinkEndTimer) clearTimeout(blinkEndTimer);
    };
  }, [prefersReducedMotion, setMoodSafe]);

  // Route greeting & safe-zone re-alignment on navigation
  useEffect(() => {
    const s = physRef.current;
    if (s) {
      s.bottomSaid = false;
      const layout = getSafeLayout(window.innerWidth, spriteW, isMobile);
      s.anchorTarget = nearestSafeX(s.anchorTarget, layout);
      if (prefersReducedMotion) {
        s.anchorX = s.anchorTarget;
      }
    }

    const greeting = ROUTE_GREETINGS[pathname];
    if (!greeting || greetedRoutes.has(pathname)) return;

    const timer = setTimeout(() => {
      greetedRoutes.add(pathname);
      say(greeting);
    }, 1100);

    return () => clearTimeout(timer);
  }, [isMobile, pathname, prefersReducedMotion, say, spriteW]);

  // Theme change reaction (skip initial render)
  useEffect(() => {
    if (prevThemeRef.current === theme) return;
    prevThemeRef.current = theme;

    const s = physRef.current;
    if (s && !prefersReducedMotion) {
      s.kick += (Math.random() > 0.5 ? 1 : -1) * 4.2;
      s.lenKick -= 180;
    }

    const startTimer = setTimeout(() => {
      wakeUp(false);
      setSuitSwap(true);
      flashMood('happy', 1200);
      say(theme === 'dark' ? 'Symbiote suit: ON. 🖤' : 'Classic suit is back! ❤️💙');

      if (suitSwapTimerRef.current) clearTimeout(suitSwapTimerRef.current);
      suitSwapTimerRef.current = setTimeout(() => {
        suitSwapTimerRef.current = null;
        setSuitSwap(false);
      }, 650);
    }, 0);

    return () => clearTimeout(startTimer);
  }, [flashMood, prefersReducedMotion, say, theme, wakeUp]);

  // External commands (e.g. from SpiderTerminal)
  useEffect(() => {
    return onSpiderCommand((cmd) => {
      const s = physRef.current;
      if (!s) return;

      if (cmd.type === 'say') {
        wakeUp(false);
        if (!prefersReducedMotion) {
          s.lenKick -= 110;
        }
        flashMood('happy', 1200);
        say(cmd.text);
      } else if (cmd.type === 'poke') {
        triggerPoke();
      } else if (cmd.type === 'spin') {
        wakeUp(false);
        if (!prefersReducedMotion) {
          s.kick += 9.5;
          s.lenKick += 140;
        }
        flashMood('dizzy', 1800);
        say('Whoa… spinning at web speed! 😵‍💫');
      }
    });
  }, [flashMood, prefersReducedMotion, say, triggerPoke, wakeUp]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const s = physRef.current;
    if (!s) return;

    wakeUp(false);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors on synthetic events.
    }
    s.pointerDown = true;
    s.pointerId = e.pointerId;
    s.dragging = false;
    s.downX = e.clientX;
    s.downY = e.clientY;
    s.dragPrevX = e.clientX;
    s.dragPrevY = e.clientY;
    s.dragPrevT = performance.now();
    s.dragVx = 0;
    s.dragVy = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const s = physRef.current;
    if (!s || !s.pointerDown || s.pointerId !== e.pointerId) return;
    if (prefersReducedMotion) return;

    if (!s.dragging) {
      if (Math.hypot(e.clientX - s.downX, e.clientY - s.downY) <= 6) return;
      s.dragging = true;
      s.dragPrevX = e.clientX;
      s.dragPrevY = e.clientY;
      s.dragPrevT = performance.now();
      setMoodSafe('surprised');
    }

    const now = performance.now();
    const dt = Math.max(0.008, (now - s.dragPrevT) / 1000);
    const vx = (e.clientX - s.dragPrevX) / dt;
    const vy = (e.clientY - s.dragPrevY) / dt;
    s.dragVx = s.dragVx * 0.45 + vx * 0.55;
    s.dragVy = s.dragVy * 0.45 + vy * 0.55;
    s.dragPrevX = e.clientX;
    s.dragPrevY = e.clientY;
    s.dragPrevT = now;

    const dx = e.clientX - s.anchorX;
    const dy = Math.max(20, e.clientY);
    const rawR = Math.hypot(dx, dy);
    const clampedLen = clamp(rawR - spriteH / 2, 50, window.innerHeight * 0.85);

    s.len = clampedLen;
    s.theta = clamp(Math.atan2(dx, dy), -2.6, 2.6);

    const R = Math.max(60, s.len + spriteH / 2);
    s.omega = clamp(
      (s.dragVx * Math.cos(s.theta) - s.dragVy * Math.sin(s.theta)) / R,
      -14,
      14,
    );
    s.lenV = clamp(
      s.dragVx * Math.sin(s.theta) + s.dragVy * Math.cos(s.theta),
      -900,
      900,
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const s = physRef.current;
    if (!s || !s.pointerDown || s.pointerId !== e.pointerId) return;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture was already released.
    }

    s.pointerDown = false;
    s.pointerId = null;

    if (s.dragging) {
      s.dragging = false;
      s.justDragged = true;
      if (justDraggedTimerRef.current) clearTimeout(justDraggedTimerRef.current);
      justDraggedTimerRef.current = setTimeout(() => {
        s.justDragged = false;
      }, 120);

      const layout = getSafeLayout(window.innerWidth, spriteW, isMobile);
      s.anchorTarget = nearestSafeX(e.clientX, layout);
      s.maxSpeed = 240;
      s.nextRoam = performance.now() + 22000;

      const flingSpeed = Math.hypot(s.dragVx, s.dragVy);
      if (flingSpeed > 650 || Math.abs(s.omega) > 4.5) {
        flashMood('dizzy', 1500);
        say('Wheeee! 🕸️');
      } else {
        flashMood('happy', 1100);
      }
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const s = physRef.current;
    if (!s) return;
    if (s.justDragged) {
      s.justDragged = false;
      return;
    }
    triggerPoke();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const s = physRef.current;
    if (!s) return;

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerPoke();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      wakeUp(false);
      if (!prefersReducedMotion) s.kick -= 2.6;
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      wakeUp(false);
      if (!prefersReducedMotion) s.kick += 2.6;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      wakeUp(false);
      if (!prefersReducedMotion) s.lenKick -= 260;
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      wakeUp(false);
      if (!prefersReducedMotion) s.lenKick += 260;
    }
  };

  return (
    <>
      <div
        ref={anchorRef}
        className="fixed top-0 left-0 z-30 pointer-events-none will-change-transform"
        style={{ width: spriteW }}
      >
        <div
          ref={rigRef}
          className="relative flex flex-col items-center will-change-transform"
          style={{ transformOrigin: '50% 0' }}
        >
          <div
            ref={threadRef}
            aria-hidden="true"
            className="w-px pointer-events-none"
            style={{
              height: 12,
              background: 'linear-gradient(to bottom, transparent 0%, var(--spider-thread) 100%)',
            }}
          />

          <div
            ref={spriteWrapRef}
            className="absolute top-0 left-0 will-change-transform"
            style={{ transformOrigin: '50% 0' }}
          >
            <button
              ref={buttonRef}
              type="button"
              data-legs={prefersReducedMotion ? 'still' : 'slow'}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onClick={handleClick}
              onKeyDown={handleKeyDown}
              aria-label={`${SPIDER_NAME} the pixel spider — click to poke, drag to swing, or use arrow keys`}
              title={`${SPIDER_NAME} — poke or drag me!`}
              className={`relative block cursor-grab active:cursor-grabbing pointer-events-auto select-none bg-transparent border-0 p-0 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${
                suitSwap ? 'spider-suit-swap' : ''
              }`}
              style={{ touchAction: 'none' }}
            >
              {/* Spider-sense zig-zag tingle */}
              <span
                ref={senseRef}
                aria-hidden="true"
                data-sense="false"
                className="spider-sense pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2"
              >
                <svg width="34" height="12" viewBox="0 0 34 12" fill="none">
                  <polyline
                    points="2,10 5,5 8,8 10,2"
                    stroke="var(--spider-body)"
                    strokeWidth="1.6"
                    strokeLinecap="square"
                  />
                  <polyline
                    points="15,9 17,4 19,8 20,1"
                    stroke="var(--spider-body)"
                    strokeWidth="1.6"
                    strokeLinecap="square"
                  />
                  <polyline
                    points="24,2 26,8 29,5 32,10"
                    stroke="var(--spider-body)"
                    strokeWidth="1.6"
                    strokeLinecap="square"
                  />
                </svg>
              </span>

              <PixelSpider mood={mood} scale={scale} pupilsRef={pupilsRef} />

              {mood === 'sleep' && (
                <span
                  aria-hidden="true"
                  className="spider-zzz pointer-events-none absolute -top-3.5 -right-3 font-mono text-[10px] font-black tracking-tight"
                  style={{ color: 'var(--spider-body)' }}
                >
                  zzz
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Speech Bubble (always mounted for smooth transitions & aria-live) */}
      <div
        ref={bubbleRef}
        role="status"
        aria-live="polite"
        data-open={bubbleOpen ? 'true' : 'false'}
        className="spider-bubble fixed top-0 left-0 z-30 pointer-events-none px-2.5 py-2 font-mono text-[11px] leading-snug font-bold"
        style={{ maxWidth: 'min(220px, 62vw)' }}
      >
        {bubbleText}
      </div>

      {/* Web Shooting Overlay */}
      {!prefersReducedMotion && (
        <svg
          aria-hidden="true"
          className="fixed inset-0 z-30 pointer-events-none w-full h-full overflow-visible"
        >
          <line
            ref={webLineRef}
            x1={0}
            y1={0}
            x2={0}
            y2={0}
            stroke="var(--spider-thread)"
            strokeWidth={1.5}
            strokeLinecap="round"
            opacity={0}
          />
          <g ref={webSplatRef} opacity={0} fill="none" stroke="var(--spider-thread)" strokeWidth={1.2}>
            <line x1={-16} y1={0} x2={16} y2={0} />
            <line x1={0} y1={-16} x2={0} y2={16} />
            <line x1={-11} y1={-11} x2={11} y2={11} />
            <line x1={-11} y1={11} x2={11} y2={-11} />
            <polygon points="0,-7 5,-5 7,0 5,5 0,7 -5,5 -7,0 -5,-5" />
            <polygon points="0,-13 9,-9 13,0 9,9 0,13 -9,9 -13,0 -9,-9" />
          </g>
        </svg>
      )}
    </>
  );
}

export default function SpiderBuddy() {
  const visible = useSpiderVisible();
  if (!visible) return null;
  return <SpiderBuddyInner />;
}
