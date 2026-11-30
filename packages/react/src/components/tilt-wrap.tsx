"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { clamp } from "../lib/gallery-utils";

export interface TiltWrapProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximum tilt in degrees. */
  maxTilt?: number;
  /** Scale while hovered. */
  scale?: number;
  /** Add a moving sheen. */
  glare?: boolean;
  disabled?: boolean;
}

/** 3D tilt that follows the pointer. Honors prefers-reduced-motion. */
const TiltWrap = React.forwardRef<HTMLDivElement, TiltWrapProps>(
  ({ maxTilt = 10, scale = 1.02, glare = false, disabled = false, className, style, children, onPointerMove, onPointerLeave, ...props }, ref) => {
    const [t, setT] = React.useState({ rx: 0, ry: 0, gx: 50, gy: 50, on: false });
    const reduce = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const off = disabled || reduce;
    return (
      <div
        ref={ref}
        className={cn("relative transition-transform duration-150 ease-out will-change-transform", className)}
        style={{
          transform: t.on ? `perspective(800px) rotateX(${t.rx}deg) rotateY(${t.ry}deg) scale(${scale})` : "perspective(800px)",
          ...style,
        }}
        onPointerMove={(e) => {
          onPointerMove?.(e);
          if (off) return;
          const r = e.currentTarget.getBoundingClientRect();
          const px = clamp((e.clientX - r.left) / r.width, 0, 1);
          const py = clamp((e.clientY - r.top) / r.height, 0, 1);
          setT({ rx: (0.5 - py) * 2 * maxTilt, ry: (px - 0.5) * 2 * maxTilt, gx: px * 100, gy: py * 100, on: true });
        }}
        onPointerLeave={(e) => {
          onPointerLeave?.(e);
          setT((s) => ({ ...s, rx: 0, ry: 0, on: false }));
        }}
        {...props}
      >
        {children}
        {glare ? (
          <span
            aria-hidden
            data-tilt-glare
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-150"
            style={{ opacity: t.on ? 1 : 0, background: `rgb(255 255 255 / 0.25)` }}
          />
        ) : null}
      </div>
    );
  }
);
TiltWrap.displayName = "TiltWrap";
export { TiltWrap };
