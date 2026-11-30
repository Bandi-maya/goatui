"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AutoplayCountdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Title of the next video. */
  title: string;
  thumbnailSrc?: string;
  /** Countdown length in seconds. */
  seconds?: number;
  /** Called once when the countdown reaches zero. */
  onComplete?: () => void;
  onCancel?: () => void;
  /** Skip the wait. */
  onPlayNow?: () => void;
  /** Hold the countdown without losing the time left. */
  paused?: boolean;
}

/** Up next card that counts down to autoplay. Cancel stops it for good. The timer is not announced every second. */
const AutoplayCountdown = React.forwardRef<HTMLDivElement, AutoplayCountdownProps>(({ title, thumbnailSrc, seconds = 8, onComplete, onCancel, onPlayNow, paused = false, className, ...props }, ref) => {
  const [left, setLeft] = React.useState(seconds);
  const [cancelled, setCancelled] = React.useState(false);
  const done = React.useRef(false);
  const cb = React.useRef(onComplete);
  cb.current = onComplete;
  React.useEffect(() => { setLeft(seconds); setCancelled(false); done.current = false; }, [seconds, title]);
  React.useEffect(() => {
    if (paused || cancelled || left <= 0) return;
    const id = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(id);
  }, [left, paused, cancelled]);
  React.useEffect(() => {
    if (left <= 0 && !cancelled && !done.current) { done.current = true; cb.current?.(); }
  }, [left, cancelled]);
  const pct = seconds > 0 ? (left / seconds) * 100 : 0;
  const btn = "min-h-9 cursor-pointer rounded-lg px-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} role="region" aria-label="Up next" className={cn("w-72 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground", className)} {...props}>
      {thumbnailSrc ? <img src={thumbnailSrc} alt="" className="aspect-video w-full object-cover" /> : <div aria-hidden className="aspect-video w-full bg-muted" />}
      <div className="space-y-2 p-3">
        <p className="text-xs text-muted-foreground">Up next</p>
        <h3 className="text-sm font-semibold">{title}</h3>
        {cancelled ? <p role="status" className="text-xs text-muted-foreground">Autoplay cancelled.</p> : (
          <>
            <p role="timer" aria-label="Time until autoplay" className="text-xs tabular-nums text-muted-foreground">{left > 0 ? `Starts in ${left}s` : "Starting"}</p>
            <div aria-hidden className="h-1 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary transition-[width] duration-1000 ease-linear motion-reduce:transition-none" style={{ width: `${pct}%` }} /></div>
          </>
        )}
        <div className="flex gap-2">
          {onPlayNow && <button type="button" onClick={onPlayNow} className={cn(btn, "bg-primary text-primary-foreground")}>Play now</button>}
          {!cancelled && <button type="button" onClick={() => { setCancelled(true); onCancel?.(); }} className={cn(btn, "border border-border hover:bg-muted")}>Cancel</button>}
        </div>
      </div>
    </div>
  );
});
AutoplayCountdown.displayName = "AutoplayCountdown";

export { AutoplayCountdown };
