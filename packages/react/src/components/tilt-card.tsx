"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface TiltCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  /** Maximum tilt in degrees. */
  maxTilt?: number;
  /** Perspective distance in px. */
  perspective?: number;
}

/** A card that leans toward the pointer in 3D and springs back. Off for touch and reduced motion. */
const TiltCard = React.forwardRef<HTMLDivElement, TiltCardProps>(({ maxTilt = 10, perspective = 900, className, children, onPointerMove, onPointerLeave, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [t, setT] = React.useState({ rx: 0, ry: 0 });
  return (
    <div style={{ perspective }} className="inline-block" onPointerLeave={() => setT({ rx: 0, ry: 0 })}>
      <motion.div
        ref={ref}
        data-rx={t.rx.toFixed(1)}
        data-ry={t.ry.toFixed(1)}
        animate={{ rotateX: t.rx, rotateY: t.ry }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
        onPointerMove={(e) => {
          onPointerMove?.(e);
          if (reduce || e.pointerType === "touch") return;
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          setT({ rx: -py * 2 * maxTilt, ry: px * 2 * maxTilt });
        }}
        onPointerLeave={onPointerLeave}
        className={cn("rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-md", className)}
        {...props}
      >
        {children}
      </motion.div>
    </div>
  );
});
TiltCard.displayName = "TiltCard";
export { TiltCard };
