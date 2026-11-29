"use client";

import * as React from "react";

function ang(x: number, y: number, cx: number, cy: number) {
  return ((Math.atan2(x - cx, -(y - cy)) * 180) / Math.PI + 360) % 360;
}

export default function TimeAnalogClock() {
  const [h, setH] = React.useState(10);
  const [m, setM] = React.useState(30);
  const [pm, setPm] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  const hourDeg = ((h % 12) + m / 60) * 30;
  const minDeg = m * 6;

  const fromPointer = (clientX: number, clientY: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const radius = Math.hypot(clientX - cx, clientY - cy) / (r.width / 2);
    const a = ang(clientX, clientY, cx, cy);
    if (radius > 0.55) {
      setM(Math.round(a / 6) % 60);
    } else {
      const hour = Math.round(a / 30) % 12;
      setH(hour === 0 ? 12 : hour);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 5 : 1;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setM((v) => (v + step) % 60); }
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setM((v) => (v - step + 60) % 60); }
    if (e.key === "PageUp") { e.preventDefault(); setH((v) => (v % 12) + 1); }
    if (e.key === "PageDown") { e.preventDefault(); setH((v) => ((v + 10) % 12) + 1); }
  };

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-[10px] border border-border bg-card p-4 @xl:p-6">
          <p className="text-sm font-medium break-words">Pick a time</p>
          <div
            ref={ref}
            role="group"
            tabIndex={0}
            aria-label={`Clock, ${h}:${String(m).padStart(2, "0")} ${pm ? "PM" : "AM"}. Arrow keys move minutes, Page Up and Down move hours.`}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDragging(true); fromPointer(e.clientX, e.clientY); }}
            onPointerMove={(e) => { if (dragging) fromPointer(e.clientX, e.clientY); }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onKeyDown={onKeyDown}
            className="relative mx-auto mt-4 size-52 cursor-pointer touch-none rounded-full border border-border bg-secondary shadow-inner outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            {Array.from({ length: 12 }, (_, i) => {
              const n = i + 1;
              const a = (n * 30 * Math.PI) / 180;
              return (
                <span
                  key={n}
                  aria-hidden
                  className="absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-xs font-medium text-muted-foreground tabular-nums"
                  style={{ left: `${50 + 40 * Math.sin(a)}%`, top: `${50 - 40 * Math.cos(a)}%` }}
                >
                  {n}
                </span>
              );
            })}
            <span aria-hidden className="absolute top-1/2 left-1/2 h-[26%] w-1 origin-bottom -translate-x-1/2 rounded-full bg-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ transform: `translateX(-50%) translateY(-100%) rotate(${hourDeg}deg)`, transformOrigin: "50% 100%", top: "50%" }} />
            <span aria-hidden className="absolute top-1/2 left-1/2 h-[38%] w-0.5 origin-bottom -translate-x-1/2 rounded-full bg-primary transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ transform: `translateX(-50%) translateY(-100%) rotate(${minDeg}deg)`, transformOrigin: "50% 100%", top: "50%" }} />
            <span aria-hidden className="absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-2 ring-card" />
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <p className="rounded-lg border border-border bg-background px-3 py-2 text-lg font-semibold tabular-nums" aria-live="polite">
              {h}:{String(m).padStart(2, "0")}
            </p>
            <div role="radiogroup" aria-label="AM or PM" className="flex overflow-hidden rounded-lg border border-border">
              {(["AM", "PM"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  role="radio"
                  aria-checked={(p === "PM") === pm}
                  onClick={() => setPm(p === "PM")}
                  className={`flex min-h-11 min-w-14 items-center justify-center px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring ${(p === "PM") === pm ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground break-words">Drag near the edge for minutes, near the centre for hours.</p>
        </div>
      </div>
    </section>
  );
}
