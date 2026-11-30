"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "../lib/utils";
import { TrophyIcon } from "../lib/icons";
import { type LoaderBaseProps } from "../lib/loader-utils";

export interface TiltMedalProps extends Omit<LoaderBaseProps, "onToggle"> {
  /** Medal title. */
  title: string;
  /** Line under the title. */
  subtitle?: string;
  /** Icon in the medal. Defaults to a trophy. */
  icon?: React.ReactNode;
}

/** Achievement medal that tilts toward the pointer. */
export const TiltMedal = React.forwardRef<HTMLDivElement, TiltMedalProps>(
  ({ title, subtitle, icon, className, children: _children, ...props }, ref) => {
    const rm = useReducedMotion();
    const rx = useMotionValue(0);
    const ry = useMotionValue(0);
    const sx = useSpring(rx, { stiffness: 260, damping: 20 });
    const sy = useSpring(ry, { stiffness: 260, damping: 20 });
    return (
      <div ref={ref} className={cn("inline-block [perspective:600px]", className)} {...props}>
        <motion.div
          tabIndex={0}
          style={{ rotateX: sx, rotateY: sy }}
          className="grid w-44 justify-items-center gap-1 rounded-2xl border border-border bg-card px-4 py-5 text-center outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onPointerMove={(e) => {
            if (rm) return;
            const b = e.currentTarget.getBoundingClientRect();
            rx.set(((e.clientY - b.top) / b.height - 0.5) * -14);
            ry.set(((e.clientX - b.left) / b.width - 0.5) * 14);
          }}
          onPointerLeave={() => { rx.set(0); ry.set(0); }}
        >
          <span className="grid size-14 place-items-center rounded-full bg-warning/15 text-warning ring-4 ring-warning/20">{icon ?? <TrophyIcon width={28} height={28} />}</span>
          <strong className="mt-1 text-sm font-semibold text-foreground">{title}</strong>
          {subtitle && <span className="text-xs text-muted-foreground">{subtitle}</span>}
        </motion.div>
      </div>
    );
  }
);
TiltMedal.displayName = "TiltMedal";
