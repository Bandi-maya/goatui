"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface HoverRevealItem {
  label: string;
  meta?: string;
  src: string;
  alt?: string;
  onSelect?: () => void;
}

export interface HoverRevealImageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Rows that reveal their image while pointed at. */
  items: HoverRevealItem[];
}

/** A list whose rows reveal a floating preview image that follows the pointer. A tap pins the preview on touch. */
const HoverRevealImage = React.forwardRef<HTMLDivElement, HoverRevealImageProps>(
  ({ items, className, onPointerMove, ...props }, ref) => {
    const reduce = useReducedMotion();
    const inner = React.useRef<HTMLDivElement | null>(null);
    const [active, setActive] = React.useState<number | null>(null);
    const [y, setY] = React.useState(0);

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      const el = inner.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const half = 80;
      setY(Math.min(Math.max(e.clientY - r.top, half), Math.max(half, r.height - half)));
    };

    const current = active !== null ? items[active] : null;

    return (
      <div
        ref={(node) => {
          inner.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("relative rounded-xl border border-border bg-card", className)}
        onPointerMove={handleMove}
        onPointerLeave={() => setActive(null)}
        {...props}
      >
        <ul>
          {items.map((item, i) => (
            <li key={item.label} className={cn(i > 0 && "border-t border-border")}>
              <button
                type="button"
                className={cn(
                  "flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors",
                  active === i ? "bg-accent/60 text-accent-foreground" : "text-card-foreground",
                  "focus-visible:outline-none focus-visible:bg-accent/60"
                )}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => {
                  setActive(i);
                  item.onSelect?.();
                }}
              >
                <span className="font-medium">{item.label}</span>
                {item.meta ? <span className="text-sm text-muted-foreground">{item.meta}</span> : null}
              </button>
            </li>
          ))}
        </ul>
        <AnimatePresence>
          {current ? (
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.alt ?? ""}
              aria-hidden={current.alt ? undefined : true}
              className="pointer-events-none absolute right-6 z-10 h-40 w-64 rounded-lg border border-border object-cover shadow-xl"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1, top: reduce ? undefined : y - 80 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              style={reduce ? { top: 24 } : undefined}
            />
          ) : null}
        </AnimatePresence>
      </div>
    );
  }
);
HoverRevealImage.displayName = "HoverRevealImage";

export { HoverRevealImage };
