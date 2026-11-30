import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";

export interface SpotlightBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: GoatTone;
  /** Spotlight radius in px. */
  radius?: number;
  /** Follow the pointer. When false the light stays at `origin`. */
  follow?: boolean;
  /** Resting position in percent. */
  origin?: { x: number; y: number };
}

/** Radial light that follows the pointer over the surface. */
const SpotlightBackground = React.forwardRef<HTMLDivElement, SpotlightBackgroundProps>(
  ({ tone: t = "primary", radius = 320, follow = true, origin = { x: 50, y: 30 }, className, children, onPointerMove, ...props }, ref) => {
    const [pos, setPos] = React.useState<{ x: string; y: string }>({ x: `${origin.x}%`, y: `${origin.y}%` });
    return (
      <div
        ref={ref}
        className={cn("relative isolate overflow-hidden bg-background", className)}
        onPointerMove={(e) => {
          onPointerMove?.(e);
          if (!follow) return;
          const r = e.currentTarget.getBoundingClientRect();
          setPos({ x: `${e.clientX - r.left}px`, y: `${e.clientY - r.top}px` });
        }}
        {...props}
      >
        <div
          aria-hidden
          data-spotlight
          className="pointer-events-none absolute inset-0 -z-10 transition-[background] duration-150"
          style={{ background: `${tone(t, 0.22)}` }}
        />
        {children}
      </div>
    );
  }
);
SpotlightBackground.displayName = "SpotlightBackground";
export { SpotlightBackground };
