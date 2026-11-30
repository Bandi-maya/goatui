"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface Tilt3DProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  /** Maximum rotation in degrees. */
  maxTilt?: number;
  /** Scale while hovered. */
  hoverScale?: number;
  /** Add a soft light that follows the pointer. */
  glare?: boolean;
  /** Turn the effect off without removing the wrapper. */
  disabled?: boolean;
  /** Perspective distance in px. */
  perspective?: number;
}

/**
 * Wraps any content and tilts it toward the pointer in 3D. Pure presentation: the children stay
 * focusable and readable. Does nothing with reduced motion or when disabled.
 */
const Tilt3D = React.forwardRef<HTMLDivElement, Tilt3DProps>(({ maxTilt = 10, hoverScale = 1.02, glare = false, disabled, perspective = 800, className, children, onMouseMove, onMouseLeave, style, ...props }, ref) => {
  const reduce = useReducedMotion();
  const off = disabled || reduce;
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const sx = useSpring(x, { stiffness: 300, damping: 24 });
  const sy = useSpring(y, { stiffness: 300, damping: 24 });
  const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt]);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const bg = useTransform([gx, gy], ([a, b]) => `rgb(255 255 255 / 0.22)`);
  const [hover, setHover] = React.useState(false);
  return (
    <motion.div
      ref={ref}
      data-tilt={off ? "off" : "on"}
      onMouseMove={(e) => {
        onMouseMove?.(e);
        if (off) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width);
        y.set((e.clientY - r.top) / r.height);
        setHover(true);
      }}
      onMouseLeave={(e) => {
        onMouseLeave?.(e);
        x.set(0.5);
        y.set(0.5);
        setHover(false);
      }}
      style={{ ...(off ? {} : { rotateX, rotateY, transformPerspective: perspective, scale: hover ? hoverScale : 1 }), transformStyle: "preserve-3d", ...style }}
      className={cn("relative", className)}
      {...(props as object)}
    >
      {children}
      {glare && !off && <motion.span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: bg, opacity: hover ? 1 : 0 }} />}
    </motion.div>
  );
});
Tilt3D.displayName = "Tilt3D";

export { Tilt3D };
