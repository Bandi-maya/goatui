"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CursorSpotlightProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Glow radius in px. */
  size?: number;
  /** Glow strength, 0 to 1. */
  intensity?: number;
}

/** A card whose surface is lit by a soft glow that follows the pointer. The glow fades out when the pointer leaves. */
const CursorSpotlight = React.forwardRef<HTMLDivElement, CursorSpotlightProps>(({ size = 240, intensity = 0.25, className, children, onPointerMove, onPointerLeave, onPointerEnter, ...props }, ref) => {
  const local = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => local.current as HTMLDivElement);
  const [on, setOn] = React.useState(false);
  return (
    <div
      ref={local}
      data-active={on || undefined}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        if (e.pointerType !== "touch") setOn(true);
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        const el = local.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--gx", `${e.clientX - r.left}px`);
        el.style.setProperty("--gy", `${e.clientY - r.top}px`);
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        setOn(false);
      }}
      className={cn("relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-card-foreground", className)}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 motion-reduce:hidden"
        style={{
          opacity: on ? 1 : 0,
          background: `color-mix(in oklab, hsl(var(--goat-primary)) ${Math.round(intensity * 100)}%, transparent)`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
});
CursorSpotlight.displayName = "CursorSpotlight";
export { CursorSpotlight };
