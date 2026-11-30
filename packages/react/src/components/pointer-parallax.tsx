"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ParallaxPointerLayer {
  /** Higher depth travels further. 0 stays put. */
  depth: number;
  children: React.ReactNode;
}

export interface PointerParallaxProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Layers drifting with the pointer, front to back. */
  layers: ParallaxPointerLayer[];
  /** Pixels a depth-1 layer travels at the far edge. */
  range?: number;
}

/** Layers drift apart as the pointer crosses the frame; they settle back when it leaves. Touch drags shift them too. */
const PointerParallax = React.forwardRef<HTMLDivElement, PointerParallaxProps>(
  ({ layers, range = 28, className, onPointerMove, onPointerLeave, ...props }, ref) => {
    const reduce = useReducedMotion();
    const inner = React.useRef<HTMLDivElement | null>(null);
    const [off, setOff] = React.useState({ x: 0, y: 0 });

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      if (reduce) return;
      const el = inner.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      setOff({
        x: ((e.clientX - r.left) / r.width - 0.5) * 2,
        y: ((e.clientY - r.top) / r.height - 0.5) * 2,
      });
    };
    const reset = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(e);
      setOff({ x: 0, y: 0 });
    };

    return (
      <div
        ref={(node) => {
          inner.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("relative overflow-hidden rounded-xl border border-border bg-card", className)}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        {...props}
      >
        {layers.map((layer, i) => (
          <motion.div
            key={i}
            className={i === 0 ? "relative" : "absolute inset-0 grid place-items-center"}
            animate={{ x: off.x * layer.depth * range, y: off.y * layer.depth * range }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 150, damping: 20 }}
          >
            {layer.children}
          </motion.div>
        ))}
      </div>
    );
  }
);
PointerParallax.displayName = "PointerParallax";

export { PointerParallax };
