"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { useMotionOk } from "../lib/sections";

export interface ReadingProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  "aria-label": string;
  /** Controlled progress, 0-100. When omitted the bar tracks window scroll itself. */
  value?: number;
}

/** Fixed top bar that fills with reading progress; self-tracks window scroll when uncontrolled. */
const ReadingProgress = React.forwardRef<HTMLDivElement, ReadingProgressProps>(
  ({ className, "aria-label": ariaLabel, value, ...props }, ref) => {
    const motionOk = useMotionOk();
    const [scrolled, setScrolled] = React.useState(0);
    const controlled = value !== undefined;
    React.useEffect(() => {
      if (controlled) return;
      const update = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setScrolled(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
      };
      update();
      window.addEventListener("scroll", update, { passive: true });
      return () => window.removeEventListener("scroll", update);
    }, [controlled]);
    const pct = controlled ? Math.min(100, Math.max(0, value)) : scrolled;
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        className={cn("fixed inset-x-0 top-0 z-50 h-1 bg-muted", className)}
        {...props}
      >
        {motionOk ? (
          <motion.div className="h-full origin-left bg-primary" style={{ scaleX: pct / 100, width: "100%" }} aria-hidden />
        ) : (
          <div className="h-full bg-primary" style={{ width: `${pct}%` }} aria-hidden />
        )}
      </div>
    );
  }
);
ReadingProgress.displayName = "ReadingProgress";

export { ReadingProgress };
