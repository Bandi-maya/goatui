"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface TiltGlareCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximum lean in degrees on each axis. */
  maxTilt?: number;
  /** Show the light glare that follows the pointer. */
  glare?: boolean;
  children?: React.ReactNode;
}

/** A card that leans toward the pointer with a moving light glare. Touch drag tilts; release settles it back. */
const TiltGlareCard = React.forwardRef<HTMLDivElement, TiltGlareCardProps>(
  ({ maxTilt = 16, glare = true, className, children, onPointerMove, onPointerLeave, ...props }, ref) => {
    const reduce = useReducedMotion();
    const inner = React.useRef<HTMLDivElement | null>(null);
    const [tilt, setTilt] = React.useState({ rx: 0, ry: 0 });
    const [spot, setSpot] = React.useState({ x: 50, y: 50, o: 0 });

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      const el = inner.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      if (!reduce) setTilt({ rx: -py * (maxTilt * 0.875), ry: px * maxTilt });
      setSpot({ x: (px + 0.5) * 100, y: (py + 0.5) * 100, o: 1 });
    };
    const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(e);
      setTilt({ rx: 0, ry: 0 });
      setSpot((s) => ({ ...s, o: 0 }));
    };

    return (
      <div
        ref={(node) => {
          inner.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        style={{ perspective: 800 }}
        className={cn("w-full", className)}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        {...props}
      >
        <motion.div
          className="relative overflow-hidden rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm"
          animate={reduce ? {} : { rotateX: tilt.rx, rotateY: tilt.ry }}
          transition={{ type: "spring", stiffness: 240, damping: 18 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {glare ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: reduce ? 0 : spot.o,
                background: `hsl(var(--foreground) / 0.12)`,
              }}
            />
          ) : null}
          <div className="relative">{children}</div>
        </motion.div>
      </div>
    );
  }
);
TiltGlareCard.displayName = "TiltGlareCard";

export { TiltGlareCard };
