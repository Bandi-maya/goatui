"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "../lib/utils";
import { StarIcon } from "../lib/icons";

export interface HoloBadgePropsHx extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  /** Badge text. */
  children: React.ReactNode;
  /** Leading icon. Defaults to a star. */
  icon?: React.ReactNode;
}

/** Badge with a foil sheen and a small 3D tilt that follows the pointer. */
export const HoloBadgeHx = React.forwardRef<HTMLButtonElement, HoloBadgePropsHx>(
  ({ children, icon, className, onPointerMove, onPointerLeave, onFocus, onBlur, ...props }, ref) => {
    const rm = useReducedMotion();
    const inner = React.useRef<HTMLButtonElement | null>(null);
    const rx = useMotionValue(0);
    const ry = useMotionValue(0);
    const sx = useSpring(rx, { stiffness: 260, damping: 20 });
    const sy = useSpring(ry, { stiffness: 260, damping: 20 });
    const reset = () => { rx.set(0); ry.set(0); };
    return (
      <span className="inline-block [perspective:500px]">
        <motion.button
          ref={(el) => {
            inner.current = el;
            if (typeof ref === "function") ref(el);
            else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = el;
          }}
          type="button"
          style={{ rotateX: sx, rotateY: sy }}
          whileTap={{ scale: 0.96 }}
          onPointerMove={(e) => {
            onPointerMove?.(e);
            const el = inner.current;
            if (!el || rm) return;
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            el.style.setProperty("--mx", `${Math.round(px * 100)}%`);
            el.style.setProperty("--my", `${Math.round(py * 100)}%`);
            rx.set((0.5 - py) * 18);
            ry.set((px - 0.5) * 24);
          }}
          onPointerLeave={(e) => { onPointerLeave?.(e); reset(); }}
          onFocus={(e) => { onFocus?.(e); if (!rm) { rx.set(-6); ry.set(8); } }}
          onBlur={(e) => { onBlur?.(e); reset(); }}
          className={cn("relative inline-flex appearance-none items-center gap-2 overflow-hidden rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
          {...props}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(circle_at_var(--mx,30%)_var(--my,20%),hsl(var(--goat-primary)/0.35),transparent_55%),linear-gradient(115deg,transparent_30%,hsl(var(--goat-foreground)/0.12)_50%,transparent_70%)]"
          />
          <span className="relative text-primary">{icon ?? <StarIcon width={16} height={16} fill="currentColor" />}</span>
          <span className="relative">{children}</span>
        </motion.button>
      </span>
    );
  }
);
HoloBadgeHx.displayName = "HoloBadgeHx";
