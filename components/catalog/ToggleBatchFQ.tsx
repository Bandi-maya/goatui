"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/* Toggle batch FQ. Five switches with different shapes and gestures.      */
/* Theme variables only, 44px hit areas, no purple.                         */

const EASE = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-3 sm:p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30 p-3">
        {children}
      </div>
      <p className="pt-2 text-center text-[11px] text-muted-foreground sm:text-xs">{hint}</p>
    </div>
  );
}

/* 1. Roller switch: the state word rolls like a drum. Closest existing: ClassicSwitch. */
export function RollerSwitch() {
  const [on, setOn] = useState(false);
  return (
    <Stage hint="Tap: the drum rolls between OFF and ON.">
      <button type="button" role="switch" aria-checked={on} aria-label="Hotspot" onClick={() => setOn((v) => !v)} className="group flex min-h-11 items-center gap-4 rounded-2xl border border-border bg-background px-4 py-2 text-left transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground">
        <span className="text-sm font-medium text-foreground">Hotspot</span>
        <span className="relative h-9 w-16 overflow-hidden rounded-lg bg-foreground text-background" style={{ perspective: 120 }}>
          <motion.span className="absolute inset-0 grid place-items-center text-sm font-semibold" animate={{ rotateX: on ? 90 : 0, opacity: on ? 0 : 1 }} transition={{ duration: 0.28, ease: EASE }} style={{ transformOrigin: "50% 100%" }}>OFF</motion.span>
          <motion.span className="absolute inset-0 grid place-items-center bg-foreground text-sm font-semibold" initial={false} animate={{ rotateX: on ? 0 : -90, opacity: on ? 1 : 0 }} transition={{ duration: 0.28, ease: EASE }} style={{ transformOrigin: "50% 0%" }}>ON</motion.span>
        </span>
      </button>
    </Stage>
  );
}

/* 2. Hold to switch: a ring fills while pressed, release early cancels. Keyboard: Enter or Space flips at once. Closest: SlideConfirm. */
export function HoldSwitch() {
  const [on, setOn] = useState(false);
  const [p, setP] = useState(0);
  const raf = useRef(0);
  const t0 = useRef(0);
  const stop = () => { cancelAnimationFrame(raf.current); setP(0); };
  const start = () => {
    t0.current = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0.current) / 700);
      setP(k);
      if (k >= 1) { setOn((v) => !v); setP(0); return; }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const R = 30, C = 2 * Math.PI * R;
  return (
    <Stage hint="Press and hold to flip. Enter or Space flips instantly.">
      <div className="flex flex-col items-center gap-3">
        <button type="button" role="switch" aria-checked={on} aria-label="Lock gallery" onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOn((v) => !v); } }} className="relative grid h-[76px] w-[76px] touch-none select-none place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2">
          <svg width="76" height="76" viewBox="0 0 76 76" className="absolute -rotate-90" aria-hidden>
            <circle cx="38" cy="38" r={R} fill="none" strokeWidth="5" className="stroke-border" />
            <circle cx="38" cy="38" r={R} fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-foreground" strokeDasharray={C} strokeDashoffset={C * (1 - p)} />
          </svg>
          <span className={"grid h-[52px] w-[52px] place-items-center rounded-full transition-colors duration-200 " + (on ? "bg-foreground text-background" : "bg-muted text-foreground")} style={{ transform: `scale(${1 - p * 0.12})` }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d={on ? "M8 11V8a4 4 0 0 1 8 0v3" : "M8 11V8a4 4 0 0 1 7.5-2"} />
            </svg>
          </span>
        </button>
        <span className="text-sm text-foreground">{on ? "Gallery locked" : "Gallery open"}</span>
      </div>
    </Stage>
  );
}

/* 3. Master switch with children: the master shows a mixed state. Closest: TriStateSegment. */
export function MasterSwitchGroup() {
  const names = ["Booking alerts", "Payment alerts", "Gallery views"];
  const [v, setV] = useState([true, false, true]);
  const count = v.filter(Boolean).length;
  const mixed = count > 0 && count < v.length;
  const Sw = ({ on, mixed: m, label, onClick }: { on: boolean; mixed?: boolean; label: string; onClick: () => void }) => (
    <button type="button" role="switch" aria-checked={m ? "mixed" : on} aria-label={label} onClick={onClick} className="relative grid h-11 w-14 shrink-0 place-items-center focus-visible:outline-none">
      <span className={"relative h-7 w-12 rounded-full transition-colors duration-200 " + (on || m ? "bg-foreground" : "bg-border")}>
        <motion.span className="absolute top-1 h-5 w-5 rounded-full bg-background" animate={{ left: m ? 14 : on ? 24 : 4 }} transition={{ type: "spring", stiffness: 500, damping: 34 }} />
      </span>
    </button>
  );
  return (
    <Stage hint="The master reads mixed when only some children are on.">
      <div className="w-full max-w-[320px] rounded-xl border border-border bg-background">
        <div className="flex items-center justify-between border-b border-border px-3">
          <span className="text-sm font-semibold text-foreground">{mixed ? `Notifications (${count}/${v.length})` : "Notifications"}</span>
          <Sw on={count === v.length} mixed={mixed} label="All notifications" onClick={() => setV(v.map(() => count !== v.length))} />
        </div>
        {names.map((n, i) => (
          <div key={n} className="flex items-center justify-between px-3 pl-6">
            <span className="text-sm text-muted-foreground">{n}</span>
            <Sw on={v[i]} label={n} onClick={() => setV((a) => a.map((x, j) => (j === i ? !x : x)))} />
          </div>
        ))}
      </div>
    </Stage>
  );
}

/* 4. Timed switch: turn it on for 15 s, 30 s or until you turn it off; it flips back by itself. Closest: ClassicSwitch. */
export function TimedSwitch() {
  const [on, setOn] = useState(false);
  const [dur, setDur] = useState(15);
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (!on || dur === 0) return;
    setLeft(dur);
    const id = setInterval(() => setLeft((l) => { if (l <= 1) { setOn(false); return 0; } return l - 1; }), 1000);
    return () => clearInterval(id);
  }, [on, dur]);
  return (
    <Stage hint="Pick a duration, then switch on. It switches itself off.">
      <div className="flex w-full max-w-[320px] flex-col gap-3 rounded-xl border border-border bg-background p-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">Studio lights</p>
            <p className="text-xs tabular-nums text-muted-foreground">{on ? (dur ? `Off in ${left}s` : "On until you stop it") : "Off"}</p>
          </div>
          <button type="button" role="switch" aria-checked={on} aria-label="Studio lights" onClick={() => setOn((v) => !v)} className="grid h-11 w-16 place-items-center">
            <span className={"relative h-8 w-14 rounded-full transition-colors duration-200 " + (on ? "bg-foreground" : "bg-border")}>
              <motion.span className="absolute top-1 h-6 w-6 rounded-full bg-background" animate={{ left: on ? 28 : 4 }} transition={{ type: "spring", stiffness: 500, damping: 34 }} />
            </span>
          </button>
        </div>
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1" role="radiogroup" aria-label="Duration">
          {[15, 30, 0].map((d) => (
            <button key={d} type="button" role="radio" aria-checked={dur === d} onClick={() => setDur(d)} className={"min-h-11 rounded-md text-sm transition-colors duration-150 " + (dur === d ? "bg-background font-medium text-foreground shadow-sm" : "text-muted-foreground")}>{d ? `${d}s` : "Manual"}</button>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 5. Drag rocker: a vertical light switch you drag or tap; it snaps to the nearest end. Closest: SquishSwitch. */
export function DragRocker() {
  const [on, setOn] = useState(false);
  const [y, setY] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const H = 120, TH = 52;
  const pos = y ?? (on ? 0 : H - TH);
  const move = (cy: number) => {
    const r = track.current?.getBoundingClientRect(); if (!r) return;
    setY(Math.min(H - TH, Math.max(0, cy - r.top - TH / 2)));
  };
  const end = () => { if (y !== null) setOn(y < (H - TH) / 2); setY(null); };
  return (
    <Stage hint="Drag the rocker or tap it. Arrow keys also work.">
      <div className="flex items-center gap-6">
        <div ref={track} role="switch" aria-checked={on} aria-label="Spotlight" tabIndex={0} onKeyDown={(e) => { if (e.key === "ArrowUp") setOn(true); if (e.key === "ArrowDown") setOn(false); if (e.key === " " || e.key === "Enter") { e.preventDefault(); setOn((v) => !v); } }} onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientY); }} onPointerMove={(e) => { if (e.buttons) move(e.clientY); }} onPointerUp={end} className="relative w-[64px] cursor-grab touch-none select-none rounded-2xl border border-border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground" style={{ height: H + 12 }}>
          <motion.div className="absolute left-1.5 right-1.5 top-1.5 grid place-items-center rounded-xl bg-foreground text-[11px] font-semibold text-background" style={{ height: TH }} animate={{ y: pos }} transition={y === null ? { type: "spring", stiffness: 520, damping: 34 } : { duration: 0 }}>{on ? "ON" : "OFF"}</motion.div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className={"h-10 w-10 rounded-full transition-all duration-300 " + (on ? "bg-foreground shadow-[0_0_22px_6px_rgba(250,204,21,0.55)]" : "bg-border")} />
          <span className="text-xs text-muted-foreground">{on ? "Lit" : "Dark"}</span>
        </div>
      </div>
    </Stage>
  );
}
