"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReadingProgressBarPropsWorker extends React.HTMLAttributes<HTMLDivElement> {
  /** Element whose scroll is tracked. Omit to track the window. */
  targetRef?: React.RefObject<HTMLElement | null>;
  /** Total words, used for the minutes left. */
  words?: number;
  /** Words per minute. */
  wpm?: number;
  /** Fixed progress from 0 to 1. Overrides scroll tracking. */
  progress?: number;
}

/** A thin bar that fills as you scroll an article, with minutes left beside it. Use inside a sticky header. */
const ReadingProgressBarWorker = React.forwardRef<HTMLDivElement, ReadingProgressBarPropsWorker>(({ targetRef, words, wpm = 220, progress, className, ...props }, ref) => {
  const [p, setP] = React.useState(progress ?? 0);
  React.useEffect(() => {
    if (progress != null) { setP(progress); return; }
    const el = targetRef?.current;
    const read = () => {
      const max = el ? el.scrollHeight - el.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
      const top = el ? el.scrollTop : window.scrollY;
      setP(max > 0 ? Math.min(Math.max(top / max, 0), 1) : 0);
    };
    read();
    const t: HTMLElement | Window = el ?? window;
    t.addEventListener("scroll", read, { passive: true });
    return () => t.removeEventListener("scroll", read);
  }, [targetRef, progress]);
  const left = words ? Math.max(0, Math.ceil((words * (1 - p)) / wpm)) : null;
  return (
    <div ref={ref} className={cn("flex items-center gap-3", className)} {...props}>
      <div role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p * 100)} className="h-1 flex-1 overflow-hidden rounded-full bg-muted"><div className="h-full origin-left rounded-full bg-primary" style={{ width: `${p * 100}%` }} /></div>
      {left != null && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{left === 0 ? "Done" : `${left} min left`}</span>}
    </div>
  );
});
ReadingProgressBarWorker.displayName = "ReadingProgressBarWorker";

export { ReadingProgressBarWorker };
