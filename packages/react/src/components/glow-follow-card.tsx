"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlowFollowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Diameter of the glow in px. */
  glowSize?: number;
  children?: React.ReactNode;
}

/** A card whose outer glow tracks the pointer and fades in on hover. */
const GlowFollowCard = React.forwardRef<HTMLDivElement, GlowFollowCardProps>(
  ({ glowSize = 240, className, children, onPointerMove, ...props }, ref) => {
    const inner = React.useRef<HTMLDivElement | null>(null);
    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const el = inner.current;
      if (el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--gf-x", `${e.clientX - r.left}px`);
        el.style.setProperty("--gf-y", `${e.clientY - r.top}px`);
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
        className={cn("group relative rounded-xl", className)}
        onPointerMove={handleMove}
        {...props}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `hsl(var(--primary) / 0.45)`,
          }}
        />
        <div className="relative rounded-xl border border-border bg-card p-6 text-card-foreground">{children}</div>
      </div>
    );
  }
);
GlowFollowCard.displayName = "GlowFollowCard";

export { GlowFollowCard };
