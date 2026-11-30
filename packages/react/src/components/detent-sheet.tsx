"use client";

import * as React from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { cn } from "../lib/utils";

export interface DetentSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Visible heights as fractions of the container, smallest first, for example [0.25, 0.5, 0.9]. */
  detents?: readonly number[];
  detent?: number;
  defaultDetent?: number;
  onDetentChange?: (index: number) => void;
  /** Height of the container the sheet lives in. Defaults to 480. */
  height?: number;
  title: string;
}

/**
 * An inline bottom sheet that rests at snap heights. Drag the handle or use the handle's Up and Down keys.
 * It sits inside a positioned parent, so it works for maps, players and cards without a portal.
 */
const DetentSheet = React.forwardRef<HTMLDivElement, DetentSheetProps>(
  ({ detents = [0.25, 0.5, 0.9], detent, defaultDetent = 0, onDetentChange, height = 480, title, className, children, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultDetent);
    const idx = Math.min(detent ?? inner, detents.length - 1);
    const reduce = useReducedMotion();
    const set = (n: number) => {
      const to = Math.min(Math.max(n, 0), detents.length - 1);
      if (detent === undefined) setInner(to);
      onDetentChange?.(to);
    };
    const onEnd = (_: unknown, info: PanInfo) => {
      const visible = detents[idx] * height - info.offset.y;
      let best = 0;
      detents.forEach((d, k) => {
        if (Math.abs(d * height - visible) < Math.abs(detents[best] * height - visible)) best = k;
      });
      set(best);
    };
    const top = height - detents[idx] * height;
    return (
      <div ref={ref} className={cn("relative overflow-hidden", className)} style={{ height }} {...props}>
        <motion.section
          aria-label={title}
          className="absolute inset-x-0 bottom-0 flex flex-col rounded-t-2xl border border-border bg-card text-card-foreground shadow-xl"
          style={{ height: detents[detents.length - 1] * height }}
          initial={false}
          animate={{ y: top - (height - detents[detents.length - 1] * height) }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 36 }}
          drag="y"
          dragListener={false}
          dragMomentum={false}
        >
          <motion.div
            role="slider"
            tabIndex={0}
            aria-label={`${title} height`}
            aria-orientation="vertical"
            aria-valuemin={0}
            aria-valuemax={detents.length - 1}
            aria-valuenow={idx}
            aria-valuetext={`${Math.round(detents[idx] * 100)} percent`}
            className="grid h-7 shrink-0 cursor-grab touch-none place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onKeyDown={(e) => {
              if (e.key === "ArrowUp") (e.preventDefault(), set(idx + 1));
              if (e.key === "ArrowDown") (e.preventDefault(), set(idx - 1));
              if (e.key === "Home") (e.preventDefault(), set(0));
              if (e.key === "End") (e.preventDefault(), set(detents.length - 1));
            }}
            onClick={() => set(idx === detents.length - 1 ? 0 : idx + 1)}
            onPanEnd={onEnd}
          >
            <span aria-hidden className="h-1 w-10 rounded-full bg-border" />
          </motion.div>
          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">{children}</div>
        </motion.section>
      </div>
    );
  }
);
DetentSheet.displayName = "DetentSheet";

export { DetentSheet };
