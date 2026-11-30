"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ProgressButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onProgress"> {
  /** Controlled fill, 0 to 100. Omit for the built-in run: click fills over `duration`, then shows done. */
  progress?: number;
  /** Milliseconds for the built-in run. */
  duration?: number;
  doneLabel?: string;
  onComplete?: () => void;
  children?: React.ReactNode;
}

/** A button that fills with progress left to right, then confirms. */
const ProgressButton = React.forwardRef<HTMLButtonElement, ProgressButtonProps>(
  (
    { progress, duration = 1600, doneLabel = "Done", onComplete, className, children = "Start", onClick, ...props },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [auto, setAuto] = React.useState<number | null>(null);
    const [done, setDone] = React.useState(false);
    const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);
    React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

    const controlled = progress !== undefined;
    const value = controlled ? progress : auto ?? 0;
    const running = !controlled && auto !== null && !done;

    const start = (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      if (controlled || running || done) return;
      setAuto(0);
      const t0 = performance.now();
      const tick = () => {
        const p = Math.min(1, (performance.now() - t0) / duration);
        setAuto(p * 100);
        if (p < 1) {
          timers.current.push(setTimeout(tick, 33) as unknown as ReturnType<typeof setTimeout>);
        } else {
          setDone(true);
          onComplete?.();
          timers.current.push(
            setTimeout(() => {
              setDone(false);
              setAuto(null);
            }, 1600)
          );
        }
      };
      tick();
    };

    return (
      <span className="relative inline-block">
      <button
        ref={ref}
        type="button"
        className={cn(
          "relative overflow-hidden rounded-md border border-primary/40 bg-card px-6 py-2.5 text-sm font-semibold text-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className
        )}
        onClick={start}
        {...props}
      >
        <motion.span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 bg-primary/20"
          initial={false}
          animate={{ width: `${value}%` }}
          transition={reduce || !controlled ? { duration: 0.05 } : { duration: 0.25, ease: "easeOut" }}
        />
        <span className="relative">{done ? doneLabel : children}</span>
      </button>
      <span
        role="progressbar"
        className="sr-only"
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={100}
      />
      </span>
    );
  }
);
ProgressButton.displayName = "ProgressButton";

export { ProgressButton };
