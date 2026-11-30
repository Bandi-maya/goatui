"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReadingProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Element being read. Progress follows how far the page has scrolled through it. */
  targetRef?: React.RefObject<HTMLElement | null>;
  /** Fixed progress from 0 to 100, for previews and tests. Overrides the scroll. */
  value?: number;
  /** Total reading time in minutes, used for the time left. */
  totalMinutes?: number;
  /** Stick to the top of the scroll container. */
  sticky?: boolean;
}

/** A reading progress bar. It follows scrolling through the target, and shows the percent and the minutes left. Moves with a short ease and stays still under reduced motion. */
const ReadingProgressBar = React.forwardRef<HTMLDivElement, ReadingProgressBarProps>(({ targetRef, value, totalMinutes, sticky, className, ...props }, ref) => {
  const [auto, setAuto] = React.useState(0);
  React.useEffect(() => {
    if (value !== undefined || !targetRef) return;
    const on = () => {
      const el = targetRef.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      setAuto(span <= 0 ? (r.bottom <= window.innerHeight ? 100 : 0) : Math.min(Math.max((-r.top / span) * 100, 0), 100));
    };
    on();
    window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [targetRef, value]);
  const p = Math.round(Math.min(Math.max(value ?? auto, 0), 100));
  const left = totalMinutes !== undefined ? Math.max(Math.ceil(totalMinutes * (1 - p / 100)), 0) : undefined;
  return (
    <div ref={ref} className={cn("w-[40rem] max-w-full bg-background py-2", sticky && "sticky top-0 z-10", className)} {...props}>
      <div role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p} className="h-1.5 w-full overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-primary motion-safe:transition-[width] motion-safe:duration-150 motion-safe:ease-out" style={{ width: p + "%" }} /></div>
      <p aria-hidden className="m-0 mt-1 flex justify-between text-xs tabular-nums text-muted-foreground"><span>{p}% read</span>{left !== undefined && <span>{p >= 100 ? "Finished" : left + " min left"}</span>}</p>
    </div>
  );
});
ReadingProgressBar.displayName = "ReadingProgressBar";
export { ReadingProgressBar };
