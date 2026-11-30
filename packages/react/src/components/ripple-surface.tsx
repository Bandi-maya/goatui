"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface RippleSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Ripple lifetime in ms. */
  duration?: number;
  children?: React.ReactNode;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

/** Any surface answers presses with a ripple from the touch point, pointers of every kind included. */
const RippleSurface = React.forwardRef<HTMLDivElement, RippleSurfaceProps>(
  ({ duration = 600, className, children, onPointerDown, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [ripples, setRipples] = React.useState<Ripple[]>([]);
    const idRef = React.useRef(0);
    const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);
    React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

    const handleDown = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(e);
      if (reduce) return;
      const r = e.currentTarget.getBoundingClientRect();
      const id = ++idRef.current;
      setRipples((rs) => [...rs, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
      timers.current.push(setTimeout(() => setRipples((rs) => rs.filter((rp) => rp.id !== id)), duration));
    };

    return (
      <div
        ref={ref}
        className={cn("relative overflow-hidden rounded-xl border border-border bg-card", className)}
        onPointerDown={handleDown}
        {...props}
      >
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            aria-hidden="true"
            className="pointer-events-none absolute h-3 w-3 rounded-full bg-primary/30"
            style={{ left: r.x, top: r.y, marginLeft: -6, marginTop: -6 }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 32, opacity: 0 }}
            transition={{ duration: duration / 1000, ease: "easeOut" }}
          />
        ))}
        {children}
      </div>
    );
  }
);
RippleSurface.displayName = "RippleSurface";

export { RippleSurface };
