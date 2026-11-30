import type * as React from "react";
import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

/** Spring presets shared by the loader family. */
export const springSoft = { type: "spring" as const, stiffness: 260, damping: 22 };
export const springBouncy = { type: "spring" as const, stiffness: 320, damping: 14 };

/** Props shared by every loader root element. */
export interface LoaderBaseProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Accessible name announced to assistive tech. Visually hidden. */
  label?: string;
}

/** Token-styled shimmer block used by every skeleton. */
export const shimmer =
  "relative overflow-hidden rounded-md bg-muted after:absolute after:inset-0 after:-translate-x-full after:animate-[goat-shimmer_1.6s_ease-in-out_infinite] motion-reduce:after:hidden after:bg-background/70";

/** Snappy spring for value changes. */
export const springSnappy = { type: "spring" as const, stiffness: 520, damping: 32, mass: 0.9 };

/** Animated count-up toward a target. Returns the current display value. */
export function useCountUp(target: number, duration = 1.3): number {
  const [val, setVal] = useState(0);
  const from = useRef(0);
  const rm = useReducedMotion();
  useEffect(() => {
    if (rm) {
      from.current = target;
      setVal(target);
      return;
    }
    const c = animate(from.current, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        from.current = v;
        setVal(v);
      },
    });
    return () => c.stop();
  }, [target, rm, duration]);
  return Math.round(val);
}
