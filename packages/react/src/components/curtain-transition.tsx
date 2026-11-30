"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CurtainTransitionProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Set true to play. The curtain covers the screen, calls onCovered, then lifts and calls onDone. Set back to false after onDone. */
  active: boolean;
  /** Called while the curtain fully covers the content. Swap the page here. */
  onCovered?: () => void;
  onDone?: () => void;
  /** Milliseconds for each of the cover and the lift. */
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
  placement?: "fixed" | "absolute";
}

type Phase = "idle" | "cover" | "lift";

const HIDDEN = { up: "translateY(100%)", down: "translateY(-100%)", left: "translateX(100%)", right: "translateX(-100%)" } as const;
const EXIT = { up: "translateY(-100%)", down: "translateY(100%)", left: "translateX(-100%)", right: "translateX(100%)" } as const;

/** A full-area wipe for dramatic page changes. Reduced motion skips the wipe but still calls the callbacks in order. */
const CurtainTransition = React.forwardRef<HTMLDivElement, CurtainTransitionProps>(({ active, onCovered, onDone, duration = 450, direction = "up", placement = "fixed", className, style, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [phase, setPhase] = React.useState<Phase>("idle");
  const [armed, setArmed] = React.useState(false);
  const cb = React.useRef({ onCovered, onDone });
  cb.current = { onCovered, onDone };
  React.useEffect(() => {
    if (!active) return;
    if (reduce) {
      cb.current.onCovered?.();
      cb.current.onDone?.();
      return;
    }
    setArmed(false);
    setPhase("cover");
    const raf = requestAnimationFrame(() => setArmed(true));
    const t1 = setTimeout(() => {
      cb.current.onCovered?.();
      setPhase("lift");
    }, duration);
    const t2 = setTimeout(() => {
      setPhase("idle");
      cb.current.onDone?.();
    }, duration * 2);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [active, duration, reduce]);
  const transform = phase === "cover" ? (armed ? "translate(0,0)" : HIDDEN[direction]) : phase === "lift" ? EXIT[direction] : HIDDEN[direction];
  return (
    <div
      ref={ref}
      aria-hidden
      data-phase={phase}
      className={cn("pointer-events-none inset-0 z-50 bg-primary", placement, phase === "idle" && "invisible", phase !== "idle" && "pointer-events-auto", className)}
      style={{ transform, transition: phase === "idle" ? "none" : `transform ${duration}ms cubic-bezier(0.76, 0, 0.24, 1)`, ...style }}
      {...props}
    />
  );
});
CurtainTransition.displayName = "CurtainTransition";
export { CurtainTransition };
