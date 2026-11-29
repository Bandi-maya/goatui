"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";

const CATS = [
  { name: "Engineering", cls: "bg-primary", dot: "bg-primary" },
  { name: "Design", cls: "bg-emerald-500", dot: "bg-emerald-500" },
  { name: "Marketing", cls: "bg-amber-500", dot: "bg-amber-500" },
  { name: "Operations", cls: "bg-slate-400", dot: "bg-slate-400" },
];
const MIN_SEG = 5;

export default function SliderBudgetSplit() {
  const [vals, setVals] = React.useState([40, 25, 20, 15]);
  const barRef = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef<number | null>(null);

  const bounds = React.useMemo(() => {
    const b: number[] = [];
    let acc = 0;
    for (let i = 0; i < vals.length - 1; i++) { acc += vals[i]; b.push(acc); }
    return b;
  }, [vals]);

  const moveBoundary = (i: number, pct: number) => {
    setVals((prev) => {
      const next = [...prev];
      const lo = (i === 0 ? 0 : bounds[i - 1]) + MIN_SEG;
      const hi = (i === bounds.length - 1 ? 100 : bounds[i + 1]) - MIN_SEG;
      const clamped = Math.max(lo, Math.min(hi, pct));
      const old = bounds[i];
      next[i] += clamped - old;
      next[i + 1] -= clamped - old;
      return next;
    });
  };

  const fromPointer = (clientX: number) => {
    const bar = barRef.current;
    if (bar === null || drag.current === null) return;
    const r = bar.getBoundingClientRect();
    moveBoundary(drag.current, ((clientX - r.left) / r.width) * 100);
  };

  const bump = (i: number, delta: number) => {
    setVals((prev) => {
      const next = [...prev];
      const want = next[i] + delta;
      const clamped = Math.max(MIN_SEG, Math.min(100 - MIN_SEG * (next.length - 1), want));
      let diff = clamped - next[i];
      next[i] = clamped;
      const order = next.map((_, j) => j).filter((j) => j !== i).sort((a, b) => next[b] - next[a]);
      for (const j of order) {
        if (diff === 0) break;
        const take = Math.max(MIN_SEG, next[j] - diff);
        const moved = next[j] - take;
        next[j] = take;
        diff -= moved;
      }
      return next;
    });
  };

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-[10px] border border-border bg-card p-4 @xl:p-6">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-sm font-medium break-words">Split the budget</p>
            <p className="text-xs text-muted-foreground tabular-nums">Total 100%</p>
          </div>
          <div ref={barRef} className="relative mt-4 flex h-12 w-full overflow-visible rounded-lg border border-border">
            {CATS.map((c, i) => (
              <div key={c.name} className={`h-full ${c.cls} ${i === 0 ? "rounded-l-[7px]" : ""} ${i === CATS.length - 1 ? "rounded-r-[7px]" : ""} transition-[width] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none`} style={{ width: `${vals[i]}%` }} />
            ))}
            {bounds.map((b, i) => (
              <button
                key={i}
                type="button"
                role="slider"
                aria-label={`Boundary between ${CATS[i].name} and ${CATS[i + 1].name}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(b)}
                aria-orientation="horizontal"
                onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = i; }}
                onPointerMove={(e) => { if (drag.current === i) fromPointer(e.clientX); }}
                onPointerUp={() => { drag.current = null; }}
                onPointerCancel={() => { drag.current = null; }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") { e.preventDefault(); moveBoundary(i, b - 1); }
                  if (e.key === "ArrowRight") { e.preventDefault(); moveBoundary(i, b + 1); }
                }}
                className="absolute top-1/2 z-10 flex min-h-11 min-w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-border bg-card shadow-md outline-none transition-transform duration-150 hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring active:scale-95 motion-reduce:transition-none"
                style={{ left: `${b}%` }}
              >
                <span aria-hidden className="flex gap-0.5">
                  <span className="h-3.5 w-0.5 rounded-full bg-muted-foreground" />
                  <span className="h-3.5 w-0.5 rounded-full bg-muted-foreground" />
                </span>
              </button>
            ))}
          </div>
          <ul className="mt-4 space-y-1.5">
            {CATS.map((c, i) => (
              <li key={c.name} className="flex items-center gap-2">
                <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${c.dot}`} />
                <span className="min-w-0 flex-1 truncate text-sm">{c.name}</span>
                <span className="w-10 text-right text-sm font-medium tabular-nums" aria-live="polite">{Math.round(vals[i])}%</span>
                <span className="flex shrink-0 gap-1">
                  <button type="button" aria-label={`Decrease ${c.name}`} onClick={() => bump(i, -1)} className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-border bg-card outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring active:scale-95">
                    <HugeiconsIcon icon={MinusSignIcon} size={16} strokeWidth={2} aria-hidden />
                  </button>
                  <button type="button" aria-label={`Increase ${c.name}`} onClick={() => bump(i, 1)} className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-border bg-card outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring active:scale-95">
                    <HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={2} aria-hidden />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
