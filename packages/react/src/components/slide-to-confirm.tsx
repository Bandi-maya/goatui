"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface SlideToConfirmProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  label?: string;
  confirmedLabel?: string;
  /** Fraction of the track the thumb must pass to confirm. Default 0.75. */
  threshold?: number;
  onConfirm?: () => void;
}

const SIZE = 44;

function Icon({ done }: { done: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {done ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M9 6l6 6-6 6" />}
    </svg>
  );
}

/** Drag the thumb across the track to confirm. Enter or Space confirms from the keyboard. */
const SlideToConfirm = React.forwardRef<HTMLDivElement, SlideToConfirmProps>(
  ({ label = "Slide to confirm", confirmedLabel = "Confirmed", threshold = 0.75, onConfirm, className, ...props }, forwardedRef) => {
    const [done, setDone] = React.useState(false);
    const reduce = useReducedMotion();
    const track = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(forwardedRef, () => track.current as HTMLDivElement);
    const x = useMotionValue(0);
    const travel = () => (track.current ? track.current.clientWidth - SIZE : 200);
    const fill = useTransform(x, (v) => Math.min(1, Math.max(0, (v + SIZE / 2) / Math.max(1, travel() + SIZE))));

    const finish = () => {
      setDone(true);
      if (reduce) x.jump(travel());
      else animate(x, travel(), { type: "spring", stiffness: 400, damping: 28 });
      onConfirm?.();
    };
    const release = () => {
      if (x.get() >= travel() * threshold) return finish();
      if (reduce) x.jump(0);
      else animate(x, 0, { type: "spring", stiffness: 350, damping: 24 });
    };

    return (
      <div
        ref={track}
        role="button"
        tabIndex={0}
        aria-label={done ? confirmedLabel : label}
        data-done={done}
        className={cn(
          "relative h-11 w-full max-w-xs touch-none overflow-hidden rounded-full border border-border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className
        )}
        onKeyDown={(e) => {
          if (!done && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            finish();
          }
        }}
        {...props}
      >
        <motion.span className="absolute inset-0 origin-left rounded-[inherit] bg-primary" style={{ scaleX: done ? 1 : fill }} />
        <span
          className={cn(
            "pointer-events-none absolute inset-0 z-10 flex items-center justify-center text-xs font-semibold tracking-wide transition-colors",
            done ? "text-primary-foreground" : "text-foreground"
          )}
        >
          {done ? confirmedLabel : label}
        </span>
        <motion.span
          className={cn(
            "absolute left-1 top-1 z-20 flex size-9 items-center justify-center rounded-full",
            done ? "bg-transparent text-primary-foreground" : "cursor-grab bg-card text-primary shadow-md active:cursor-grabbing"
          )}
          style={{ x }}
          {...(done
            ? {}
            : { drag: "x" as const, dragConstraints: track, dragElastic: 0, dragMomentum: false, onDragEnd: release })}
        >
          <Icon done={done} />
        </motion.span>
      </div>
    );
  }
);
SlideToConfirm.displayName = "SlideToConfirm";

export { SlideToConfirm };
