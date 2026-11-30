"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CursorFollowerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Ring diameter in px at rest. */
  size?: number;
  /** Hide the native cursor inside the region. Off by default so pointer users keep their normal cursor. */
  hideNativeCursor?: boolean;
}

/**
 * A ring that trails the mouse pointer inside a region. Over any element with a data-cursor attribute the ring grows
 * and shows that attribute's text, e.g. data-cursor="View". Not shown for touch or reduced motion.
 */
const CursorFollower = React.forwardRef<HTMLDivElement, CursorFollowerProps>(({ size = 28, hideNativeCursor = false, className, children, onPointerMove, onPointerLeave, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [s, setS] = React.useState<{ x: number; y: number; label: string } | null>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const label = (e.target as HTMLElement).closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? "";
        setS({ x: e.clientX - r.left, y: e.clientY - r.top, label });
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        setS(null);
      }}
      className={cn("relative overflow-hidden", hideNativeCursor && "cursor-none", className)}
      {...props}
    >
      {children}
      {s && (
        <span
          aria-hidden
          data-follower
          data-label={s.label || undefined}
          className={cn(
            "pointer-events-none absolute left-0 top-0 grid place-items-center rounded-full border border-primary text-[11px] font-medium text-primary-foreground transition-[width,height,background-color] duration-200 ease-out",
            s.label ? "bg-primary" : "bg-transparent"
          )}
          style={{ width: s.label ? size * 2.4 : size, height: s.label ? size * 2.4 : size, transform: `translate(${s.x}px, ${s.y}px) translate(-50%, -50%)` }}
        >
          {s.label}
        </span>
      )}
    </div>
  );
});
CursorFollower.displayName = "CursorFollower";
export { CursorFollower };
