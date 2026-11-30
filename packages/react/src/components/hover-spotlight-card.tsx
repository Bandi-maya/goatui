"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoverSpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Spotlight radius in px. */
  radius?: number;
  children?: React.ReactNode;
}

/** A card with a soft light that follows the pointer across its surface. */
const HoverSpotlightCard = React.forwardRef<HTMLDivElement, HoverSpotlightCardProps>(
  ({ radius = 180, className, children, onPointerMove, ...props }, ref) => {
    const inner = React.useRef<HTMLDivElement | null>(null);
    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const el = inner.current;
      if (el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--gs-x", `${e.clientX - r.left}px`);
        el.style.setProperty("--gs-y", `${e.clientY - r.top}px`);
      }
      onPointerMove?.(e);
    };
    return (
      <div
        ref={(node) => {
          inner.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn(
          "relative overflow-hidden rounded-xl border border-border bg-card p-6 text-card-foreground",
          className
        )}
        onPointerMove={handleMove}
        {...props}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `hsl(var(--primary) / 0.22)`,
          }}
        />
        <div className="relative">{children}</div>
      </div>
    );
  }
);
HoverSpotlightCard.displayName = "HoverSpotlightCard";

export { HoverSpotlightCard };
