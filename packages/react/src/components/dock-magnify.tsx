"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { cn } from "../lib/utils";
import type { DockItem } from "./dock-types";

export interface DockMagnifyProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: readonly DockItem[];
  onSelect?: (id: string) => void;
  /** Resting item size in px. */
  size?: number;
  /** Largest item size in px when the pointer is directly over it. */
  magnification?: number;
}

function Slot({ item, x, size, max, onSelect, reduce }: { item: DockItem; x: MotionValue<number>; size: number; max: number; onSelect?: (id: string) => void; reduce: boolean | null }) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const dist = useTransform(x, (v) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? v - (r.left + r.width / 2) : Infinity;
  });
  const raw = useTransform(dist, [-140, 0, 140], [size, max, size]);
  const w = useSpring(raw, { stiffness: 380, damping: 28, mass: 0.4 });
  return (
    <motion.button
      ref={ref}
      type="button"
      disabled={item.disabled}
      aria-label={item.label}
      title={item.label}
      onClick={() => onSelect?.(item.id)}
      style={reduce ? { width: size, height: size } : { width: w, height: w }}
      className="relative flex shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 [&>svg]:h-1/2 [&>svg]:w-1/2"
    >
      {item.icon}
      {item.badge != null && <span className="absolute -right-1 -top-1 rounded-full bg-primary px-1.5 text-[10px] tabular-nums text-primary-foreground">{item.badge}</span>}
    </motion.button>
  );
}

/** Dock whose icons grow with distance to the pointer. Items stay a fixed size on touch and with reduced motion. */
const DockMagnify = React.forwardRef<HTMLDivElement, DockMagnifyProps>(({ items, onSelect, size = 44, magnification = 68, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const x = useMotionValue(-1e6);
  return (
    <div
      ref={ref}
      role="toolbar"
      aria-label="Dock"
      onPointerMove={(e) => { if (e.pointerType === "mouse") x.set(e.clientX); }}
      onPointerLeave={() => x.set(-1e6)}
      className={cn("inline-flex items-end gap-2 rounded-2xl border border-border bg-muted/60 p-2", className)}
      style={{ minHeight: size + 16 }}
      {...props}
    >
      {items.map((it) => (
        <Slot key={it.id} item={it} x={x} size={size} max={magnification} onSelect={onSelect} reduce={reduce} />
      ))}
    </div>
  );
});
DockMagnify.displayName = "DockMagnify";

export { DockMagnify };
