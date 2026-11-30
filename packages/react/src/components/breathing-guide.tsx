"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BreathPattern { inhale: number; hold?: number; exhale: number; holdAfter?: number }

export interface BreathingGuideProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Seconds per phase. */
  pattern?: BreathPattern;
  running?: boolean;
  defaultRunning?: boolean;
  onRunningChange?: (running: boolean) => void;
  /** Called after each full breath with the count so far. */
  onCycle?: (count: number) => void;
}

type Phase = { word: string; seconds: number; scale: number };
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A breathing guide. A circle grows while you breathe in, holds, and shrinks while you breathe out. The phase is always written as a word with the seconds left, so it works without motion, and reduced motion removes the animation. */
const BreathingGuide = React.forwardRef<HTMLDivElement, BreathingGuideProps>(({ pattern = { inhale: 4, hold: 4, exhale: 6 }, running, defaultRunning = false, onRunningChange, onCycle, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultRunning), on = running ?? inner;
  const phases = React.useMemo<Phase[]>(() => [
    { word: "Breathe in", seconds: pattern.inhale, scale: 1 },
    ...(pattern.hold ? [{ word: "Hold", seconds: pattern.hold, scale: 1 }] : []),
    { word: "Breathe out", seconds: pattern.exhale, scale: 0.55 },
    ...(pattern.holdAfter ? [{ word: "Rest", seconds: pattern.holdAfter, scale: 0.55 }] : []),
  ], [pattern.inhale, pattern.hold, pattern.exhale, pattern.holdAfter]);
  const [st, setSt] = React.useState({ idx: 0, left: phases[0].seconds, count: 0 }), { idx, left, count } = st;
  const cb = React.useRef(onCycle); cb.current = onCycle;
  React.useEffect(() => { if (count > 0) cb.current?.(count); }, [count]);
  React.useEffect(() => { setSt({ idx: 0, left: phases[0].seconds, count: 0 }); }, [phases]);
  React.useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setSt((s) => {
      if (s.left > 1) return { ...s, left: s.left - 1 };
      const n = (s.idx + 1) % phases.length;
      return { idx: n, left: phases[n].seconds, count: s.count + (n === 0 ? 1 : 0) };
    }), 1000);
    return () => clearInterval(t);
  }, [on, phases]);
  const p = phases[Math.min(idx, phases.length - 1)], started = on || count > 0 || idx > 0 || left !== phases[0].seconds;
  const toggle = () => { setInner(!on); onRunningChange?.(!on); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-xs flex-col items-center gap-3 rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="relative flex h-44 w-44 items-center justify-center">
        <span aria-hidden className="absolute inset-0 rounded-full border-2 border-dashed border-border" />
        <span aria-hidden style={{ transform: `scale(${started ? p.scale : 0.55})`, transitionDuration: `${p.seconds}s` }} className="absolute inset-3 rounded-full border-2 border-foreground bg-muted transition-transform ease-in-out motion-reduce:transition-none" />
        <div role="status" aria-live="polite" className="relative text-center"><p className="text-base font-semibold text-foreground">{started ? p.word : "Ready"}</p><p className="text-2xl font-semibold tabular-nums text-foreground">{started ? left : ""}</p></div>
      </div>
      <p className="text-xs text-muted-foreground">{pattern.inhale} in{pattern.hold ? `, ${pattern.hold} hold` : ""}, {pattern.exhale} out{pattern.holdAfter ? `, ${pattern.holdAfter} rest` : ""}. {count} {count === 1 ? "breath" : "breaths"}.</p>
      <button type="button" aria-pressed={on} onClick={toggle} className={cn("min-h-11 w-32 rounded-md border-2 border-foreground text-sm font-semibold", on ? "bg-card text-foreground" : "bg-foreground text-background", focus)}>{on ? "Pause" : count > 0 || started ? "Resume" : "Start"}</button>
    </div>
  );
});
BreathingGuide.displayName = "BreathingGuide";

export { BreathingGuide };
