"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface TiltShadowCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onDragEnter" | "onDragLeave" | "onDrop" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration" | "onTransitionEnd"> {
  /** Max tilt in degrees. */
  maxTilt?: number;
  /** Children rendered inside the card. */
  children: React.ReactNode;
}

/** A card that tilts toward the pointer while its shadow leans the other way. No glare layer. */
const TiltShadowCard = React.forwardRef<HTMLDivElement, TiltShadowCardProps>(
  ({ maxTilt = 10, children, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);
    const sx = useSpring(px, { stiffness: 200, damping: 24 });
    const sy = useSpring(py, { stiffness: 200, damping: 24 });
    const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt]);
    const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt]);
    const shadowX = useTransform(sx, [0, 1], [12, -12]);
    const shadowY = useTransform(sy, [0, 1], [12, -12]);
    const boxShadow = useTransform([shadowX, shadowY], ([x, y]) => `${x}px ${y}px 32px hsl(0 0% 0% / 0.14)`);

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduce) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width === 0) return;
      px.set((e.clientX - rect.left) / rect.width);
      py.set((e.clientY - rect.top) / rect.height);
    };
    const onPointerLeave = () => {
      px.set(0.5);
      py.set(0.5);
    };

    return (
      <motion.div
        ref={ref}
        className={cn("rounded-xl border border-border bg-card p-6 text-card-foreground", className)}
        style={reduce ? undefined : { rotateX, rotateY, boxShadow, transformPerspective: 800 }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
TiltShadowCard.displayName = "TiltShadowCard";

export { TiltShadowCard };
