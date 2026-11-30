"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { cn } from "../lib/utils";

export interface DockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
}

export interface DockMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: readonly DockItem[];
  onSelect?: (id: string) => void;
  /** Base icon size in px. */
  size?: number;
  /** Peak scale under the pointer. Set 1 to turn magnification off. */
  magnification?: number;
  label?: string;
}

function DockButton({ item, mouseX, size, magnification, onSelect }: { item: DockItem; mouseX: MotionValue<number>; size: number; magnification: number; onSelect?: (id: string) => void }) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const dist = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? x - (r.left + r.width / 2) : Infinity;
  });
  const scale = useTransform(dist, [-110, 0, 110], [1, magnification, 1]);
  const spring = useSpring(scale, { stiffness: 400, damping: 28 });
  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={item.label}
      title={item.label}
      aria-current={item.active ? "page" : undefined}
      disabled={item.disabled}
      onClick={() => onSelect?.(item.id)}
      style={{ width: size, height: size, scale: spring, transformOrigin: "bottom" }}
      className={cn("relative grid shrink-0 cursor-pointer place-items-center rounded-xl bg-muted text-xl transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50")}
    >
      <span aria-hidden>{item.icon}</span>
      {item.active && <span aria-hidden className="absolute -bottom-1.5 size-1 rounded-full bg-primary" />}
    </motion.button>
  );
}

/** A macOS-style dock. Icons grow near the pointer. With reduced motion or magnification 1 it is a plain toolbar. */
const DockMenu = React.forwardRef<HTMLDivElement, DockMenuProps>(({ items, onSelect, size = 44, magnification = 1.6, label = "Dock", className, ...props }, ref) => {
  const x = useMotionValue(Infinity);
  const reduce = useReducedMotion();
  const mag = reduce ? 1 : magnification;
  return (
    <div
      ref={ref}
      role="toolbar"
      aria-label={label}
      onMouseMove={(e) => x.set(e.clientX)}
      onMouseLeave={() => x.set(Infinity)}
      className={cn("inline-flex items-end gap-2 rounded-2xl border border-border bg-card px-3 pb-2 pt-2 text-card-foreground shadow-lg", className)}
      style={{ minHeight: size + 24 }}
      {...props}
    >
      {items.map((it) => (
        <DockButton key={it.id} item={it} mouseX={x} size={size} magnification={mag} onSelect={onSelect} />
      ))}
    </div>
  );
});
DockMenu.displayName = "DockMenu";

export { DockMenu };
