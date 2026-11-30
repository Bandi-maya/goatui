"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/* Shared: magnetic proximity tracking. Writes --mx/--my in px, GPU-only. */
function useMagnet<T extends HTMLElement>(strength: number) {
  const ref = React.useRef<T | null>(null);
  const onMove = React.useCallback(
    (e: React.PointerEvent<T>) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.setProperty("--mx", `${(x * 0.18 * strength).toFixed(1)}px`);
      el.style.setProperty("--my", `${(y * 0.24 * strength).toFixed(1)}px`);
    },
    [strength]
  );
  const onLeave = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--mx", "0px");
    el.style.setProperty("--my", "0px");
  }, []);
  return { ref, onMove, onLeave };
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] flex-none" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] flex-none" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] flex-none" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5.5" y="10.5" width="13" height="9" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </svg>
  );
}

const stageCls =
  "flex justify-center py-2 min-w-0 [&_button]:cursor-pointer [&_button]:border-0 [&_button]:bg-transparent [&_button]:text-inherit [&_button]:touch-manipulation [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-ring [&_button:focus-visible]:outline-offset-2";

export interface MagneticDetentButtonProps {
  label?: string;
  onConfirm?: () => void;
}

/** Magnetic button that leans toward the pointer and flashes a confirmed state. */
const MagneticDetentButton = React.forwardRef<HTMLSpanElement, MagneticDetentButtonProps>(
  ({ label = "Get started", onConfirm }, ref) => {
    const { ref: magnetRef, onMove, onLeave } = useMagnet<HTMLButtonElement>(1);
    const [done, setDone] = React.useState(false);
    const press = () => {
      if (done) return;
      setDone(true);
      onConfirm?.();
      setTimeout(() => setDone(false), 1600);
    };
    return (
      <span ref={ref} className={stageCls}>
        <button
          ref={magnetRef}
          type="button"
          className={cn(
            "relative min-h-11 overflow-hidden rounded-[10px] text-background shadow-[0_10px_24px_-12px_rgba(23,35,53,0.35)] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none",
            done ? "bg-success" : "bg-foreground"
          )}
          style={{ transform: "translate(var(--mx, 0px), var(--my, 0px))" }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          onClick={press}
          aria-live="polite"
        >
          <span
            className="pointer-events-none absolute inset-0 animate-[goat-hac-sheen_4.6s_cubic-bezier(0.23,1,0.32,1)_infinite] motion-reduce:animate-none"
            style={{ background: "rgba(255,255,255,0.18)" }}
            aria-hidden="true"
          />
          <span className="relative flex items-center gap-2 px-5 py-[11px] text-sm font-semibold tracking-[-0.01em]">
            <span>{done ? "Confirmed" : label}</span>
            <span className="grid place-items-center transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-[3px]" aria-hidden="true">
              {done ? <CheckIcon /> : <ArrowIcon />}
            </span>
          </span>
        </button>
      </span>
    );
  }
);
MagneticDetentButton.displayName = "MagneticDetentButton";

export interface RefractiveLensPillProps {
  label?: string;
}

/** Pill with a refractive sweep and magnetic drift toward the pointer. */
const RefractiveLensPill = React.forwardRef<HTMLSpanElement, RefractiveLensPillProps>(
  ({ label = "Lens" }, ref) => {
    const { ref: magnetRef, onMove, onLeave } = useMagnet<HTMLButtonElement>(0.6);
    return (
      <span ref={ref} className={stageCls}>
        <button
          ref={magnetRef}
          type="button"
          className="relative flex min-h-11 items-center gap-2 overflow-hidden rounded-full border border-border bg-card px-[22px] py-[11px] text-sm font-semibold tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.56),0_8px_20px_-12px_rgba(23,35,53,0.3)] transition-[transform,box-shadow] duration-500 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)] hover:border-primary dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_20px_-12px_rgba(0,0,0,0.5)] motion-reduce:transform-none"
          style={{ transform: "translate(var(--mx, 0px), var(--my, 0px))" }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          <span className="pointer-events-none absolute inset-[3px] rounded-full border border-border" aria-hidden="true" />
          <span
            className="pointer-events-none absolute inset-y-0 left-0 w-[46%] animate-[goat-hac-sheen_5.4s_cubic-bezier(0.23,1,0.32,1)_infinite] motion-reduce:animate-none"
            style={{ background: "rgba(255,255,255,0.32)", transform: "translateX(-130%) skewX(-12deg)" }}
            aria-hidden="true"
          />
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] flex-none" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="7.2" />
            <path d="M8.8 10.4a3.6 3.6 0 0 1 2.6-2.2" />
          </svg>
          <span>{label}</span>
        </button>
      </span>
    );
  }
);
RefractiveLensPill.displayName = "RefractiveLensPill";

export interface HoldToConfirmTriggerProps {
  label?: string;
  holdMs?: number;
  onConfirm?: () => void;
}

/** Press-and-hold ring that confirms only after the full hold. */
const HoldToConfirmTrigger = React.forwardRef<HTMLSpanElement, HoldToConfirmTriggerProps>(
  ({ label = "Hold to confirm", holdMs = 1200, onConfirm }, ref) => {
    const [pct, setPct] = React.useState(0);
    const [done, setDone] = React.useState(false);
    const raf = React.useRef(0);
    const startT = React.useRef(0);
    const holding = React.useRef(false);
    const R = 26;
    const C = 2 * Math.PI * R;
    const down = () => {
      if (done) return;
      holding.current = true;
      startT.current = performance.now() - pct * holdMs;
      const tick = (t: number) => {
        if (!holding.current) return;
        const p = Math.min(1, (t - startT.current) / holdMs);
        setPct(p);
        if (p >= 1) {
          holding.current = false;
          setDone(true);
          onConfirm?.();
          setTimeout(() => {
            setDone(false);
            setPct(0);
          }, 1800);
          return;
        }
        raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    };
    const up = () => {
      holding.current = false;
      cancelAnimationFrame(raf.current);
      if (!done) setPct(0);
    };
    React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
    return (
      <span ref={ref} className={stageCls}>
        <button
          type="button"
          className="relative grid min-h-11 min-w-[120px] select-none justify-items-center gap-2 rounded-[10px] px-3 py-1.5 text-foreground"
          onPointerDown={down}
          onPointerUp={up}
          onPointerLeave={up}
          onPointerCancel={up}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) down();
          }}
          onKeyUp={(e) => {
            if (e.key === " " || e.key === "Enter") up();
          }}
          aria-pressed={done}
          aria-label={done ? "Confirmed" : `${label}, press and hold`}
        >
          <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" aria-hidden="true">
            <circle cx="32" cy="32" r={R} fill="none" stroke="hsl(var(--border))" strokeWidth="3" />
            <circle
              cx="32"
              cy="32"
              r={R}
              fill="none"
              stroke={done ? "hsl(var(--success))" : "hsl(var(--primary))"}
              strokeWidth="3"
              strokeLinecap="round"
              style={{ strokeDasharray: C, strokeDashoffset: C * (1 - pct), transition: "stroke 0.2s" }}
            />
          </svg>
          <span
            className={cn(
              "absolute left-1/2 top-[29px] grid h-[46px] w-[46px] -translate-x-1/2 place-items-center rounded-full border transition-all duration-300",
              done ? "border-transparent bg-success text-white scale-[1.06]" : "border-border bg-card text-foreground"
            )}
          >
            {done ? <CheckIcon /> : <LockIcon />}
          </span>
          <span className={cn("text-[12.5px] font-semibold", done ? "text-success" : "text-muted-foreground")}>
            {done ? "Confirmed" : pct > 0 ? "Keep holding" : label}
          </span>
        </button>
      </span>
    );
  }
);
HoldToConfirmTrigger.displayName = "HoldToConfirmTrigger";

export { MagneticDetentButton, RefractiveLensPill, HoldToConfirmTrigger };
