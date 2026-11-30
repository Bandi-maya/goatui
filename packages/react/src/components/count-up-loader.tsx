"use client";

import * as React from "react";
import { motion, useReducedMotion, animate } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface CountUpLoaderProps extends Omit<LoaderBaseProps, "children"> {
  /** Ring diameter in px. */
  size?: number;
  /** Controlled percentage 0 to 100. When omitted the ring loops by itself. */
  value?: number;
}

/** Conic ring with a tabular counter. Loops on its own, or shows `value`. */
export const CountUpLoader = React.forwardRef<HTMLDivElement, CountUpLoaderProps>(
  ({ size = 64, value, label = "Loading progress", className, ...props }, ref) => {
    const rm = useReducedMotion();
    const controlled = value !== undefined;
    const [auto, setAuto] = React.useState(0);
    React.useEffect(() => {
      if (controlled) return;
      if (rm) {
        setAuto(100);
        return;
      }
      const controls = animate(0, 100, {
        duration: 2.6,
        ease: [0.65, 0, 0.35, 1],
        repeat: Infinity,
        repeatDelay: 0.6,
        onUpdate: (v) => setAuto(Math.round(v)),
      });
      return () => controls.stop();
    }, [rm, controlled]);
    const pct = Math.max(0, Math.min(100, Math.round(controlled ? (value as number) : auto)));
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label={label}
        className={cn("inline-block", className)}
        {...props}
      >
        <div
          className="grid place-items-center rounded-full"
          style={{
            width: size,
            height: size,
            background: `conic-gradient(var(--color-primary) ${pct * 3.6}deg, var(--color-muted) 0deg)`,
          }}
        >
          <div className="grid size-[calc(100%-12px)] place-items-center rounded-full bg-card">
            <motion.span
              className="block text-[15px] font-bold tabular-nums text-foreground"
              animate={{ scale: !rm && pct === 100 ? 1.22 : 1 }}
              transition={springBouncy}
            >
              {pct}
            </motion.span>
          </div>
        </div>
      </div>
    );
  }
);
CountUpLoader.displayName = "CountUpLoader";
