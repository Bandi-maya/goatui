"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface RipplePressProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** How long a ripple lives, in ms. */
  rippleDuration?: number;
  children?: React.ReactNode;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

/** A primary button that answers every press with a ripple from the touch point. */
const RipplePress = React.forwardRef<HTMLButtonElement, RipplePressProps>(
  ({ rippleDuration = 620, className, children = "Press me", onPointerDown, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [ripples, setRipples] = React.useState<Ripple[]>([]);
    const idRef = React.useRef(0);
    const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);

    React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

    const handleDown = (e: React.PointerEvent<HTMLButtonElement>) => {
      if (!reduce) {
        const r = e.currentTarget.getBoundingClientRect();
        const id = ++idRef.current;
        setRipples((rs) => [...rs, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
        timers.current.push(setTimeout(() => setRipples((rs) => rs.filter((rp) => rp.id !== id)), rippleDuration));
      }
      onPointerDown?.(e);
    };

    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          "relative overflow-hidden rounded-md bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-[0_8px_22px_hsl(var(--primary)/0.32)] transition-transform duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className
        )}
        onPointerDown={handleDown}
        {...props}
      >
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            aria-hidden="true"
            className="pointer-events-none absolute h-3 w-3 rounded-full bg-primary-foreground/45"
            style={{ left: r.x, top: r.y, marginLeft: -6, marginTop: -6 }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 28, opacity: 0 }}
            transition={{ duration: rippleDuration / 1000, ease: "easeOut" }}
          />
        ))}
        {children}
      </button>
    );
  }
);
RipplePress.displayName = "RipplePress";

export { RipplePress };
