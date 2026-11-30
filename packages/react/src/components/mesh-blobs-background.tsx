"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface MeshBlobsBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Seconds for the slowest blob loop. */
  duration?: number;
}

/** Blurred blue and emerald blobs drifting behind content. Fills its parent (make it relative). */
const MeshBlobsBackground = React.forwardRef<HTMLDivElement, MeshBlobsBackgroundProps>(
  ({ duration = 24, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const loop = (to: { x: string; y: string; scale: number }, d: number) =>
      reduce
        ? {}
        : { animate: to, transition: { duration: d, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as const } };
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
        {...props}
      >
        <motion.span
          className="absolute -left-[10%] top-[5%] h-[55%] w-[45%] rounded-full blur-3xl"
          style={{ background: "hsl(217 91% 60% / 0.35)" }}
          {...loop({ x: "18%", y: "12%", scale: 1.15 }, duration * 0.75)}
        />
        <motion.span
          className="absolute right-[-8%] top-[20%] h-[50%] w-[40%] rounded-full blur-3xl"
          style={{ background: "hsl(199 89% 60% / 0.35)" }}
          {...loop({ x: "-16%", y: "20%", scale: 0.9 }, duration * 0.9)}
        />
        <motion.span
          className="absolute bottom-[-12%] left-[28%] h-[55%] w-[45%] rounded-full blur-3xl"
          style={{ background: "hsl(160 84% 45% / 0.3)" }}
          {...loop({ x: "12%", y: "-18%", scale: 1.2 }, duration)}
        />
      </div>
    );
  }
);
MeshBlobsBackground.displayName = "MeshBlobsBackground";

export { MeshBlobsBackground };
