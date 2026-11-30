"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";

export interface RipplePressPropsWorker extends React.HTMLAttributes<HTMLDivElement> {
  tone?: GoatTone;
  /** Ripple lifetime in ms. */
  duration?: number;
  disabled?: boolean;
}

interface Drop { id: number; x: number; y: number; size: number }

/** Wrapper that emits an expanding ripple from the press point. Put a button or card inside. */
const RipplePressWorker = React.forwardRef<HTMLDivElement, RipplePressPropsWorker>(
  ({ tone: t = "primary", duration = 600, disabled = false, className, children, onPointerDown, ...props }, ref) => {
    const [drops, setDrops] = React.useState<Drop[]>([]);
    const id = React.useRef(0);
    return (
      <div
        ref={ref}
        className={cn("relative inline-block overflow-hidden", className)}
        onPointerDown={(e) => {
          onPointerDown?.(e);
          if (disabled) return;
          const r = e.currentTarget.getBoundingClientRect();
          const d: Drop = { id: ++id.current, x: e.clientX - r.left, y: e.clientY - r.top, size: Math.max(r.width, r.height) * 2 };
          setDrops((s) => [...s, d]);
          setTimeout(() => setDrops((s) => s.filter((x) => x.id !== d.id)), duration);
        }}
        {...props}
      >
        {children}
        {drops.map((d) => (
          <span
            key={d.id}
            aria-hidden
            data-ripple
            className="pointer-events-none absolute rounded-full"
            style={{
              left: d.x - d.size / 2,
              top: d.y - d.size / 2,
              width: d.size,
              height: d.size,
              background: tone(t, 0.3),
              animation: `goat-sonar ${duration}ms ease-out forwards`,
            }}
          />
        ))}
      </div>
    );
  }
);
RipplePressWorker.displayName = "RipplePressWorker";
export { RipplePressWorker };
