"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SlideToUnlockProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  confirmedLabel?: string;
  /** Fraction of the track that confirms on release. */
  threshold?: number;
  onConfirm?: () => void;
  /** Milliseconds before the track resets after confirming. */
  resetMs?: number;
}

/** Drag the thumb across the track to confirm; releasing early springs it back. */
const SlideToUnlock = React.forwardRef<HTMLDivElement, SlideToUnlockProps>(
  (
    { label = "Slide to unlock", confirmedLabel = "Unlocked", threshold = 0.85, onConfirm, resetMs = 1800, className, ...props },
    ref
  ) => {
    const reduce = useReducedMotion();
    const track = React.useRef<HTMLDivElement | null>(null);
    const [x, setX] = React.useState(0);
    const [max, setMax] = React.useState(0);
    const [dragging, setDragging] = React.useState(false);
    const [done, setDone] = React.useState(false);
    const startX = React.useRef(0);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    React.useEffect(() => () => {
      if (timer.current) clearTimeout(timer.current);
    }, []);

    const measure = () => {
      const el = track.current;
      if (!el) return 0;
      const w = el.clientWidth - 48; // thumb width + padding
      setMax(w);
      return w;
    };
    React.useEffect(() => {
      measure();
    }, []);

    const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (done) return;
      measure();
      startX.current = e.clientX - x;
      setDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* jsdom / older browsers */
      }
    };
    const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!dragging || done) return;
      setX(Math.max(0, Math.min(max, e.clientX - startX.current)));
    };
    const onUp = () => {
      if (!dragging || done) return;
      setDragging(false);
      if (max > 0 && x >= max * threshold) {
        setX(max);
        setDone(true);
        onConfirm?.();
        timer.current = setTimeout(() => {
          setDone(false);
          setX(0);
        }, resetMs);
      } else {
        setX(0);
      }
    };

    return (
      <div
        ref={(node) => {
          track.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        role="slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={max > 0 ? Math.round((x / max) * 100) : 0}
        aria-label={done ? confirmedLabel : label}
        className={cn(
          "relative flex h-12 w-full max-w-xs select-none items-center overflow-hidden rounded-full border border-border bg-secondary/60 px-1",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "pointer-events-none absolute inset-0 grid place-items-center text-sm font-medium transition-opacity",
            done ? "text-primary" : "text-muted-foreground"
          )}
          style={{ opacity: dragging ? 0.35 : 1 }}
        >
          {done ? confirmedLabel : label}
        </span>
        <motion.div
          data-testid="slide-thumb"
          className={cn(
            "relative z-10 grid h-10 w-10 cursor-grab touch-none place-items-center rounded-full shadow-md active:cursor-grabbing",
            done ? "bg-primary text-primary-foreground" : "bg-card text-foreground"
          )}
          animate={{ x }}
          transition={dragging || reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>
    );
  }
);
SlideToUnlock.displayName = "SlideToUnlock";

export { SlideToUnlock };
