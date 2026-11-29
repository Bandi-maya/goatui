"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.23, 1, 0.32, 1] as const;
const SPRING = { type: "spring", stiffness: 420, damping: 32 } as const;

function Stage({ children, hint, top }: { children: React.ReactNode; hint: string; top?: boolean }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-3 sm:p-4">
      <div className={"relative flex flex-1 justify-center rounded-lg border border-dashed border-border bg-muted/30 p-3 " + (top ? "items-start pt-6" : "items-center")}>
        {children}
      </div>
      <p className="pt-2 text-center text-[11px] text-muted-foreground sm:text-xs">{hint}</p>
    </div>
  );
}
const RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/* Select batch FR. */

/* 1. Plan carousel: snap-scrolling cards, the centred card is the value. Closest: SegmentPicker. */
export function PlanCarousel() {
  const plans = [["Solo", "1 gallery"], ["Studio", "10 galleries"], ["Agency", "Unlimited"], ["Custom", "Talk to us"]];
  const [i, setI] = useState(1);
  const ref = useRef<HTMLDivElement>(null);
  const go = (k: number) => { setI(k); const el = ref.current?.children[k] as HTMLElement | undefined; el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); };
  useEffect(() => { const el = ref.current?.children[1] as HTMLElement | undefined; if (el && ref.current) ref.current.scrollLeft = el.offsetLeft - (ref.current.clientWidth - el.clientWidth) / 2; }, []);
  return (
    <Stage hint="Swipe or tap a card. Arrow keys move the choice.">
      <div role="radiogroup" aria-label="Plan" className="w-full max-w-[320px]" onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(Math.min(plans.length - 1, i + 1)); } if (e.key === "ArrowLeft") { e.preventDefault(); go(Math.max(0, i - 1)); } }}>
        <div ref={ref} className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-[90px] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {plans.map(([n, d], k) => (
            <button key={n} type="button" role="radio" aria-checked={k === i} tabIndex={k === i ? 0 : -1} onClick={() => go(k)} className={"min-h-24 w-[140px] shrink-0 snap-center rounded-2xl border px-4 py-3 text-left transition-[transform,background-color,opacity] duration-200 active:scale-[0.97] " + RING + " " + (k === i ? "border-foreground bg-foreground text-background" : "border-border bg-background text-foreground opacity-70")}>
              <span className="block text-base font-semibold">{n}</span>
              <span className={"block text-xs " + (k === i ? "text-background/70" : "text-muted-foreground")}>{d}</span>
            </button>
          ))}
        </div>
        <p className="pt-2 text-center text-sm text-foreground" aria-live="polite">Plan: {plans[i][0]}</p>
      </div>
    </Stage>
  );
}

/* 2. Fan select: the options spring out in a fan around the button. Closest: BasicSelect. */
export function FanSelect() {
  const opts = ["Day", "Week", "Month", "Year"];
  const [open, setOpen] = useState(false);
  const [v, setV] = useState(1);
  return (
    <Stage hint="Open the fan, pick a range. Escape closes it.">
      <div className="relative h-[200px] w-[260px]" onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
        {opts.map((o, i) => {
          const a = (-90 + (i - 1.5) * 50) * (Math.PI / 180);
          return (
            <motion.button key={o} type="button" tabIndex={open ? 0 : -1} aria-hidden={!open} onClick={() => { setV(i); setOpen(false); }} className={"absolute left-1/2 top-[150px] grid min-h-11 min-w-[64px] place-items-center rounded-full border px-4 text-sm font-medium " + RING + " " + (v === i ? "border-foreground bg-foreground text-background" : "border-border bg-background text-foreground")} style={{ marginLeft: -32, marginTop: -22, pointerEvents: open ? "auto" : "none" }} initial={false} animate={{ x: open ? Math.cos(a) * 108 : 0, y: open ? Math.sin(a) * 104 : 0, opacity: open ? 1 : 0, scale: open ? 1 : 0.6 }} transition={{ ...SPRING, delay: open ? i * 0.025 : 0 }}>{o}</motion.button>
          );
        })}
        <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((x) => !x)} className={"absolute left-1/2 top-[150px] -ml-[56px] -mt-[22px] flex min-h-11 w-[112px] items-center justify-center gap-2 rounded-full bg-foreground text-sm font-medium text-background transition-transform duration-100 active:scale-[0.97] " + RING}>
          {opts[v]}
          <motion.svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" animate={{ rotate: open ? 180 : 0 }}><path d="m6 9 6 6 6-6" /></motion.svg>
        </button>
      </div>
    </Stage>
  );
}

/* 3. Tick slider select: drag a handle along labelled stops. Closest: SegmentPicker. */
export function TickSliderSelect() {
  const stops = ["Draft", "Review", "Approved", "Delivered"];
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const setFrom = (x: number) => { const r = track.current?.getBoundingClientRect(); if (!r) return; setI(Math.max(0, Math.min(stops.length - 1, Math.round(((x - r.left) / r.width) * (stops.length - 1))))); };
  return (
    <Stage hint="Drag the handle or tap a stop. Arrow keys step.">
      <div className="w-full max-w-[300px] px-4">
        <div ref={track} className="relative h-11 touch-none" onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); setFrom(e.clientX); }} onPointerMove={(e) => { if (e.buttons) setFrom(e.clientX); }}>
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
          <motion.div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-foreground" animate={{ width: `${(i / (stops.length - 1)) * 100}%` }} transition={SPRING} />
          {stops.map((s, k) => <span key={s} className={"absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full " + (k <= i ? "bg-foreground" : "bg-border")} style={{ left: `${(k / (stops.length - 1)) * 100}%` }} />)}
          <motion.button type="button" role="slider" aria-valuemin={0} aria-valuemax={stops.length - 1} aria-valuenow={i} aria-valuetext={stops[i]} aria-label="Status" onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); setI((v) => Math.min(stops.length - 1, v + 1)); } if (e.key === "ArrowLeft") { e.preventDefault(); setI((v) => Math.max(0, v - 1)); } }} className={"absolute top-1/2 -ml-[11px] -mt-[11px] h-[22px] w-[22px] rounded-full after:absolute after:-inset-3 after:content-[''] rounded-full border-2 border-foreground bg-background shadow-sm " + RING} animate={{ left: `${(i / (stops.length - 1)) * 100}%` }} transition={SPRING} />
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">{stops.map((s, k) => <button key={s} type="button" tabIndex={-1} onClick={() => setI(k)} className={"min-h-11 " + (k === i ? "font-semibold text-foreground" : "")}>{s}</button>)}</div>
      </div>
    </Stage>
  );
}
