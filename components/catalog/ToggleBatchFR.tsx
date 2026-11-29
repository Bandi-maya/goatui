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

/* Toggle batch FR. */

/* 1. Curtain switch: a full-width bar; the fill sweeps from where you tapped. Closest: ClassicSwitch. */
export function CurtainSwitch() {
  const [on, setOn] = useState(false);
  const [org, setOrg] = useState(50);
  return (
    <Stage hint="Tap anywhere on the bar: the fill sweeps from your finger.">
      <button type="button" role="switch" aria-checked={on} aria-label="Airplane mode" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setOrg(r.width ? ((e.clientX - r.left) / r.width) * 100 : 50); setOn((v) => !v); }} className={"relative min-h-12 w-full max-w-[300px] overflow-hidden rounded-2xl border border-border bg-background text-left transition-transform duration-100 active:scale-[0.97] " + RING}>
        <motion.span aria-hidden className="absolute inset-0 bg-foreground" initial={false} animate={{ clipPath: on ? `circle(150% at ${org}% 50%)` : `circle(0% at ${org}% 50%)` }} transition={{ duration: 0.4, ease: EASE }} />
        <span className="relative flex items-center justify-between px-4 py-3 text-sm font-medium">
          <span className={on ? "text-background" : "text-foreground"} style={{ transition: "color .25s" }}>Airplane mode</span>
          <span className={"text-xs " + (on ? "text-background" : "text-muted-foreground")} style={{ transition: "color .25s" }}>{on ? "On" : "Off"}</span>
        </span>
      </button>
    </Stage>
  );
}

/* 2. Rotary dial: a knob with three detents. Tap to turn, arrows too. Closest: TriStateSegment. */
export function DialSwitch() {
  const [k, setK] = useState(0);
  const labels = ["Off", "Low", "High"];
  const angles = [-60, 0, 60];
  return (
    <Stage hint="Tap the knob to turn it to the next detent. Arrow keys work too.">
      <div className="flex flex-col items-center gap-3">
        <div className="relative h-[120px] w-[160px]">
          {labels.map((l, i) => <span key={l} className={"absolute text-xs transition-colors " + (i === k ? "font-semibold text-foreground" : "text-muted-foreground")} style={{ left: 80 + Math.sin((angles[i] * Math.PI) / 180) * 66 - 12, top: 52 - Math.cos((angles[i] * Math.PI) / 180) * 50 }}>{l}</span>)}
          <button type="button" role="slider" aria-valuemin={0} aria-valuemax={2} aria-valuenow={k} aria-valuetext={labels[k]} aria-label="Heater" onClick={() => setK((v) => (v + 1) % 3)} onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setK((v) => Math.min(2, v + 1)); } if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setK((v) => Math.max(0, v - 1)); } }} className={"absolute left-[50px] top-[44px] h-[60px] w-[60px] rounded-full border border-border bg-background shadow-sm transition-transform duration-100 active:scale-[0.97] " + RING}>
            <motion.span className="absolute inset-0" animate={{ rotate: angles[k] }} transition={SPRING}>
              <span className="absolute left-1/2 top-1.5 h-4 w-1 -translate-x-1/2 rounded-full bg-foreground" />
            </motion.span>
          </button>
        </div>
        <span className="text-sm text-foreground" aria-live="polite">Heater: {labels[k]}</span>
      </div>
    </Stage>
  );
}

/* 3. Sun and moon switch: the knob morphs between a sun and a crescent. Closest: ClassicSwitch. */
export function SunMoonSwitch() {
  const [night, setNight] = useState(false);
  return (
    <Stage hint="Tap to swap day and night.">
      <button type="button" role="switch" aria-checked={night} aria-label="Night mode" onClick={() => setNight((v) => !v)} className={"relative h-11 w-[92px] rounded-full border border-border p-1 transition-colors duration-300 active:scale-[0.97] " + RING + (night ? " bg-foreground" : " bg-muted")}>
        <motion.span className="absolute left-1 top-1 grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-background" animate={{ x: night ? 48 : 0 }} transition={SPRING}>
          <span className="relative block h-5 w-5">
            <motion.span className="absolute inset-0 rounded-full bg-foreground" animate={{ scale: night ? 1 : 0.62 }} transition={{ duration: 0.3, ease: EASE }} />
            <motion.span className="absolute rounded-full bg-background" style={{ width: 16, height: 16, top: -2 }} animate={{ left: night ? 6 : 24, opacity: night ? 1 : 0 }} transition={{ duration: 0.3, ease: EASE }} />
          </span>
        </motion.span>
        <span className={"absolute top-1/2 -translate-y-1/2 text-[10px] font-semibold transition-all duration-300 " + (night ? "left-3 text-background opacity-100" : "right-3 text-muted-foreground opacity-100")}>{night ? "NIGHT" : "DAY"}</span>
      </button>
    </Stage>
  );
}
