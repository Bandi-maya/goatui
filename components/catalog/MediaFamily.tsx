"use client";

/* ============================================================
   GOAT UI - Media Family
   Copy-paste components. Theme tokens only.
   Springs with prefers-reduced-motion fallbacks.
   44px minimum hit areas. Preview centres itself.
   ============================================================ */

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlayIcon, PauseIcon } from "@hugeicons/core-free-icons";

/* ------------------------------------------------------------------ */
/* HoverPreviewPlayer - the clip plays only while you watch it        */
/* ------------------------------------------------------------------ */

const SCENE_COUNT = 4;
const SCENE_SECONDS = 12;
const TOTAL_SECONDS = SCENE_COUNT * SCENE_SECONDS;

function PreviewFrame({ scene }: { scene: number }) {
  const P = "hsl(var(--primary))";
  const F = "hsl(var(--foreground))";
  const M = "hsl(var(--muted))";
  const k = scene % SCENE_COUNT;
  return (
    <svg viewBox="0 0 400 225" className="block h-full w-full" aria-hidden="true">
      <rect width="400" height="225" fill={M} fillOpacity="0.5" />
      {k === 0 && (
        <g>
          <circle cx="330" cy="48" r="20" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
          <path d="M20 190 L140 92 L220 158 L290 108 L384 190 Z" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
          <path d="M20 190 L384 190" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
        </g>
      )}
      {k === 1 && (
        <g>
          <rect x="60" y="120" width="280" height="52" rx="8" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
          <rect x="60" y="96" width="280" height="26" rx="8" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={78 + i * 52} y="102" width="34" height="14" rx="4" fill={M} fillOpacity="0.9" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
          ))}
          <path d="M40 176 L360 176" stroke={F} strokeOpacity="0.35" strokeWidth="2.5" strokeDasharray="10 8" />
          <path d="M60 84 L340 84" stroke={F} strokeOpacity="0.25" strokeWidth="2" />
        </g>
      )}
      {k === 2 && (
        <g>
          <rect x="70" y="46" width="260" height="132" rx="10" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
          <path d="M200 46 L200 178 M70 112 L330 112" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${96 + i * 42} ${64 + (i % 2) * 56} q3 10 -3 15 q-5 -5 3 -15`} fill={P} fillOpacity="0.6" />
          ))}
          <path d="M70 178 L330 178" stroke={F} strokeOpacity="0.2" strokeWidth="4" />
        </g>
      )}
      {k === 3 && (
        <g>
          <path d="M40 178 L360 178" stroke={F} strokeOpacity="0.35" strokeWidth="2.5" />
          <rect x="120" y="96" width="70" height="82" rx="6" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
          <rect x="210" y="66" width="86" height="112" rx="6" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={222 + i * 24} y={82 + i * 8} width="14" height="10" rx="2" fill={M} fillOpacity="0.9" stroke={F} strokeOpacity="0.3" strokeWidth="1" />
          ))}
          <path d="M150 52 q14 -18 30 0 q-14 10 -30 0" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function HoverPreviewPlayer() {
  const reduce = useReducedMotion();
  const [hot, setHot] = useState(false);
  const [t, setT] = useState(0);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (hot && !reduce) {
      tickRef.current = setInterval(() => setT((v) => (v + 0.25) % TOTAL_SECONDS), 250);
      return () => {
        if (tickRef.current) clearInterval(tickRef.current);
      };
    }
    setT(0);
    return undefined;
  }, [hot, reduce]);

  const scene = Math.floor(t / SCENE_SECONDS) % SCENE_COUNT;
  const progress = t / TOTAL_SECONDS;

  return (
    <article className="mx-auto w-full max-w-xl overflow-hidden rounded-md border border-border bg-card shadow-sm" aria-label="Trip clip with hover preview">
      <div
        className="relative aspect-video cursor-pointer outline-none"
        onPointerEnter={() => setHot(true)}
        onPointerLeave={() => setHot(false)}
        onFocus={() => setHot(true)}
        onBlur={() => setHot(false)}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={scene}
            className="absolute inset-0"
            initial={{ opacity: reduce ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: reduce ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : 0.35 }}
          >
            <PreviewFrame scene={scene} />
          </motion.div>
        </AnimatePresence>

        <span className="absolute left-3 top-3 rounded-full bg-foreground/60 px-2.5 py-1 text-[10px] font-bold tabular-nums text-background">
          {fmt(t)} / {fmt(TOTAL_SECONDS)}
        </span>
        <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold ${hot ? "bg-primary text-primary-foreground" : "bg-foreground/60 text-background"}`}>
          {hot ? "Previewing" : "Hover to preview"}
        </span>

        <button
          type="button"
          onClick={() => setHot((v) => !v)}
          aria-label={hot ? "Stop the preview" : "Play the preview"}
          className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-foreground shadow-md transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          style={{ opacity: hot ? 0.0 : 1 }}
        >
          <HugeiconsIcon icon={hot ? PauseIcon : PlayIcon} size={18} />
        </button>

        <div className="absolute inset-x-0 bottom-0 h-1 bg-foreground/15">
          <div className="h-full bg-primary transition-[width] duration-200" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-foreground">Coastal trip, day two</h3>
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">{fmt(TOTAL_SECONDS)} clip - 4 scenes - recorded on the ghat road</p>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Preview on hover</span>
      </div>
    </article>
  );
}
