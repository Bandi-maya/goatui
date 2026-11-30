"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "../lib/utils";

export interface CursorRingProps {
  /** Ring diameter in px. */
  size?: number;
  /** Grow this much over interactive elements (links, buttons). */
  hoverScale?: number;
  className?: string;
}

function isInteractive(target: EventTarget | null): boolean {
  return (
    target instanceof Element &&
    Boolean(target.closest("a, button, [role='button'], input, select, textarea, [data-cursor-hover]"))
  );
}

/** A ring that trails the pointer with a spring and grows over interactive elements. Pointer-only devices only. */
const CursorRing = ({ size = 32, hoverScale = 1.6, className }: CursorRingProps) => {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = React.useState(false);
  const [hot, setHot] = React.useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 35 });
  const sy = useSpring(y, { stiffness: 400, damping: 35 });

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHot(isInteractive(e.target));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  if (!enabled || reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed left-0 top-0 z-50 rounded-full border-2 border-primary/70 mix-blend-difference",
        className
      )}
      style={{
        width: size,
        height: size,
        x: sx,
        y: sy,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{ scale: hot ? hoverScale : 1 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    />
  );
};
CursorRing.displayName = "CursorRing";

export { CursorRing };
