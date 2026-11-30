"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface GradientStop {
  id: number;
  /** Position 0-100 along the bar. */
  pos: number;
  /** Index into the palette. */
  color: number;
}

export interface GradientPaletteEntry {
  name: string;
  /** HSL channels as a CSS hsl() body, e.g. "217 91% 60%". */
  hsl: string;
}

const DEFAULT_PALETTE: readonly GradientPaletteEntry[] = [
  { name: "Blue", hsl: "217 91% 60%" },
  { name: "Teal", hsl: "190 80% 42%" },
  { name: "Emerald", hsl: "160 84% 39%" },
  { name: "Green", hsl: "140 60% 45%" },
  { name: "Amber", hsl: "38 92% 50%" },
  { name: "Orange", hsl: "24 90% 52%" },
  { name: "Red", hsl: "0 72% 55%" },
  { name: "Slate", hsl: "220 14% 46%" },
];

export interface GradientStopsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  stops?: readonly GradientStop[];
  defaultStops?: readonly GradientStop[];
  onStopsChange?: (stops: GradientStop[]) => void;
  palette?: readonly GradientPaletteEntry[];
  label?: string;
  "aria-label"?: string;
}

/** Multi-stop gradient editor: click the bar to add stops, drag to move, recolour or delete. */
const GradientStops = React.forwardRef<HTMLDivElement, GradientStopsProps>(
  ({ stops, defaultStops = [{ id: 1, pos: 8, color: 0 }, { id: 2, pos: 92, color: 4 }], onStopsChange, palette = DEFAULT_PALETTE, label = "Gradient", className, "aria-label": ariaLabel = "Gradient editor", ...props }, ref) => {
    const reduce = useReducedMotion();
    const nextId = React.useRef(Math.max(0, ...defaultStops.map((s) => s.id)) + 1);
    const [inner, setInner] = React.useState<GradientStop[]>([...defaultStops]);
    const list = stops ? [...stops] : inner;
    const [sel, setSel] = React.useState<number>(list[0]?.id ?? 0);
    const [dragId, setDragId] = React.useState<number | null>(null);
    const bar = React.useRef<HTMLDivElement>(null);
    const sorted = [...list].sort((a, b) => a.pos - b.pos);
    const selected = list.find((s) => s.id === sel) ?? sorted[0];
    const setStops = (next: GradientStop[]) => {
      if (stops === undefined) setInner(next);
      onStopsChange?.(next);
    };
    const posFromEvent = (e: { clientX: number }) => {
      const r = bar.current?.getBoundingClientRect();
      return r ? clamp(Math.round(((e.clientX - r.left) / r.width) * 100), 0, 100) : 0;
    };
    const addStop = (e: React.PointerEvent) => {
      if ((e.target as HTMLElement).closest("[data-stop]")) return;
      const id = nextId.current++;
      const pos = posFromEvent(e);
      setStops([...list, { id, pos, color: selected?.color ?? 0 }]);
      setSel(id);
      setDragId(id);
    };
    const moveStop = (e: React.PointerEvent) => {
      if (dragId === null) return;
      const pos = posFromEvent(e);
      setStops(list.map((s) => (s.id === dragId ? { ...s, pos } : s)));
    };
    const gradient = `linear-gradient(90deg, ${sorted.map((s) => `hsl(${palette[s.color % palette.length].hsl}) ${s.pos}%`).join(", ")})`;
    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-4", className)} {...props}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
          <span className="text-xs tabular-nums text-muted-foreground">{list.length} stops</span>
        </div>
        <div
          ref={bar}
          role="group"
          aria-label={ariaLabel}
          className="relative flex h-11 cursor-copy touch-none items-center"
          onPointerDown={addStop}
          onPointerMove={moveStop}
          onPointerUp={() => setDragId(null)}
          onPointerCancel={() => setDragId(null)}
        >
          <div className="h-4 w-full rounded-full border border-black/10" style={{ background: gradient }} />
          <AnimatePresence initial={false}>
            {sorted.map((s) => (
              <motion.div
                key={s.id}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${s.pos}%` }}
                initial={reduce ? false : { opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                <button
                  type="button"
                  data-stop
                  aria-label={`Stop at ${s.pos} percent, ${palette[s.color % palette.length].name}`}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setSel(s.id);
                    setDragId(s.id);
                  }}
                  onKeyDown={(e) => {
                    const d = e.shiftKey ? 10 : 1;
                    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                      e.preventDefault();
                      const np = clamp(s.pos + (e.key === "ArrowRight" ? d : -d), 0, 100);
                      setStops(list.map((x) => (x.id === s.id ? { ...x, pos: np } : x)));
                    }
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSel(s.id);
                    }
                  }}
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    sel === s.id && "ring-2 ring-ring"
                  )}
                >
                  <span className="block h-5 w-5 rounded-full border-2 border-card shadow" style={{ background: `hsl(${palette[s.color % palette.length].hsl})` }} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {selected && (
          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Stop colour">
              {palette.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  role="radio"
                  aria-checked={selected.color === i}
                  aria-label={p.name}
                  onClick={() => setStops(list.map((s) => (s.id === selected.id ? { ...s, color: i } : s)))}
                  className={cn("flex h-11 w-11 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", selected.color === i && "ring-2 ring-ring")}
                >
                  <span className="block h-5 w-5 rounded-full border border-black/10" style={{ background: `hsl(${p.hsl})` }} />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm tabular-nums text-foreground">{selected.pos}%</span>
              <button
                type="button"
                disabled={list.length <= 2}
                aria-label="Delete stop"
                onClick={() => {
                  const rest = list.filter((s) => s.id !== selected.id);
                  setStops(rest);
                  setSel(rest[0]?.id ?? 0);
                }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground hover:bg-accent disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 6h18" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </button>
            </div>
          </div>
        )}
        <p className="mt-2 text-xs text-muted-foreground">Click the bar to add a stop. Drag stops to move them.</p>
      </div>
    );
  }
);
GradientStops.displayName = "GradientStops";

export { GradientStops };
