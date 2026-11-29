"use client";

/* ============================================================
   GOAT UI - Exploded Layers Family (galleries)
   Copy-paste components. Theme tokens only.
   Isometric stack that separates as you drag or slide.
   Springs, reduced-motion fallback, 44px controls.
   ============================================================ */

import React, { useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";

/* ------------------------------------------------------------------ */
/* ExplodedLayersGallery - a filter coffee, taken apart               */
/* ------------------------------------------------------------------ */

const P = "hsl(var(--primary))";
const F = "hsl(var(--foreground))";
const M = "hsl(var(--muted))";

const LAYERS = [
  { name: "Lid", note: "Keeps the heat in" },
  { name: "Froth", note: "From the long pour" },
  { name: "Decoction", note: "First press, slow drip" },
  { name: "Tumbler", note: "Steel, no handle" },
  { name: "Davara", note: "Cools every pour" },
];

const GAP = 46; // px each layer travels at full separation

function LayerArt({ index }: { index: number }) {
  // index 0 = top (lid) .. 4 = bottom (davara)
  switch (index) {
    case 0:
      return (
        <g>
          <ellipse cx="200" cy="150" rx="92" ry="26" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
          <ellipse cx="200" cy="142" rx="92" ry="26" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
          <circle cx="200" cy="132" r="7" fill={F} fillOpacity="0.5" />
        </g>
      );
    case 1:
      return (
        <g>
          <ellipse cx="200" cy="150" rx="84" ry="24" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <circle key={i} cx={152 + i * 16} cy={146 + (i % 2) * 7} r="3.5" fill={M} fillOpacity="0.95" stroke={F} strokeOpacity="0.3" strokeWidth="1" />
          ))}
        </g>
      );
    case 2:
      return (
        <g>
          <ellipse cx="200" cy="150" rx="84" ry="24" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
          <ellipse cx="200" cy="147" rx="62" ry="16" fill={F} fillOpacity="0.28" />
        </g>
      );
    case 3:
      return (
        <g>
          <path d="M116 146 Q116 186 200 186 Q284 186 284 146" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
          <ellipse cx="200" cy="146" rx="84" ry="24" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
          <path d="M128 156 L128 172 M272 156 L272 172" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        </g>
      );
    default:
      return (
        <g>
          <path d="M104 148 Q104 196 200 196 Q296 196 296 148" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
          <ellipse cx="200" cy="148" rx="96" ry="27" fill={P} fillOpacity="0.25" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
          <ellipse cx="200" cy="148" rx="70" ry="18" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
        </g>
      );
  }
}

function Layer({ index, e, reduce }: { index: number; e: MotionValue<number>; reduce: boolean }) {
  // top layer lifts highest, bottom layer sinks
  const y = useTransform(e, (v) => (2 - index) * GAP * v * (reduce ? 1 : 1));
  return (
    <motion.div className="absolute inset-0" style={{ y, zIndex: 10 - index }}>
      <svg viewBox="0 0 400 300" className="block h-full w-full" aria-hidden="true">
        <LayerArt index={index} />
      </svg>
    </motion.div>
  );
}

export function ExplodedLayersGallery() {
  const reduce = useReducedMotion();
  const e = useMotionValue(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; e0: number } | null>(null);

  const labelsOpacity = useTransform(e, [0.25, 0.55], [0, 1]);

  const setE = (v: number, spring = true) => {
    const c = Math.min(1, Math.max(0, v));
    if (reduce || !spring) e.set(c);
    else animate(e, c, { type: "spring", stiffness: 240, damping: 26 });
  };

  return (
    <section className="mx-auto w-full max-w-2xl select-none" aria-label="Exploded layers gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">A filter coffee, taken apart</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{LAYERS.length} parts - drag the stack or slide to separate them</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_180px]">
        <div
          ref={boxRef}
          className="relative h-[340px] cursor-grab touch-pan-x overflow-hidden rounded-md border border-border bg-card shadow-sm active:cursor-grabbing"
          onPointerDown={(ev) => {
            drag.current = { y: ev.clientY, e0: e.get() };
            (ev.target as HTMLElement).setPointerCapture?.(ev.pointerId);
          }}
          onPointerMove={(ev) => {
            if (!drag.current) return;
            setE(drag.current.e0 + (drag.current.y - ev.clientY) / 220, false);
          }}
          onPointerUp={() => {
            drag.current = null;
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
        >
          <svg viewBox="0 0 400 300" className="absolute inset-0 block h-full w-full" aria-hidden="true">
            <rect width="400" height="300" fill={M} fillOpacity="0.35" />
            <ellipse cx="200" cy="248" rx="120" ry="16" fill={F} fillOpacity="0.06" />
          </svg>
          {LAYERS.map((_, i) => (
            <Layer key={i} index={i} e={e} reduce={!!reduce} />
          ))}
          <motion.div className="pointer-events-none absolute left-3 top-3 hidden flex-col gap-1.5 sm:flex" style={{ opacity: labelsOpacity }}>
            {LAYERS.map((l, i) => (
              <span key={l.name} className="flex items-center gap-2 rounded-md bg-card/90 px-1.5 py-0.5 text-[10px] font-semibold text-foreground shadow-sm">
                <span className="h-px w-4 bg-muted-foreground/60" />
                <span>
                  {i + 1}. {l.name} <span className="font-normal text-muted-foreground">- {l.note}</span>
                </span>
              </span>
            ))}
          </motion.div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-md border border-border bg-card p-4 shadow-sm">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">How to read it</p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-foreground">
              Five parts, one habit. Pull upward on the stack and each part lifts off in order; let go anywhere and it stays.
            </p>
            <ol className="mt-2 space-y-1 sm:hidden">
              {LAYERS.map((l, i) => (
                <li key={l.name} className="text-[11px] text-foreground">
                  <span className="font-semibold">{i + 1}. {l.name}</span>{" "}
                  <span className="text-muted-foreground">- {l.note}</span>
                </li>
              ))}
            </ol>
          </div>
          <label className="block">
            <span className="mb-1 block text-[10px] font-semibold text-muted-foreground">Separation</span>
            <input
              type="range"
              min={0}
              max={100}
              defaultValue={0}
              aria-label="Separate the layers"
              onChange={(ev) => setE(Number(ev.target.value) / 100)}
              className="h-11 w-full cursor-pointer accent-[hsl(var(--primary))]"
            />
          </label>
          <button
            type="button"
            onClick={() => setE(e.get() > 0.5 ? 0 : 1)}
            className="h-11 w-full rounded-md border border-border bg-card text-xs font-bold text-foreground shadow-sm"
          >
            {e.get() > 0.5 ? "Put it back together" : "Take it apart"}
          </button>
        </div>
      </div>
    </section>
  );
}
