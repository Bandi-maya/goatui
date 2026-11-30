"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface PullToRefreshPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Called when the pull passes the threshold or the refresh button is used. The indicator spins until it settles. */
  onRefresh: () => Promise<unknown> | void;
  /** Pull distance in px that triggers a refresh. */
  threshold?: number;
  /** Label of the visually hidden button for keyboard and screen reader users. */
  refreshLabel?: string;
  /** Text announced while refreshing. */
  refreshingLabel?: string;
}

type Phase = "idle" | "pulling" | "ready" | "refreshing";

/**
 * Pull down on a scrolled-to-top list to refresh. A hidden "Refresh" button does the same for keyboards.
 * The indicator is a ring that fills as you pull, then spins.
 */
const PullToRefreshWorker = React.forwardRef<HTMLDivElement, PullToRefreshPropsWorker>(
  ({ onRefresh, threshold = 70, refreshLabel = "Refresh", refreshingLabel = "Refreshing", className, children, ...props }, ref) => {
    const [pull, setPull] = React.useState(0);
    const [phase, setPhase] = React.useState<Phase>("idle");
    const start = React.useRef<number | null>(null);
    const box = React.useRef<HTMLDivElement | null>(null);
    React.useImperativeHandle(ref, () => box.current as HTMLDivElement);
    const run = async () => {
      setPhase("refreshing");
      setPull(threshold * 0.7);
      try {
        await onRefresh();
      } finally {
        setPhase("idle");
        setPull(0);
      }
    };
    const end = () => {
      if (start.current === null) return;
      start.current = null;
      if (phase === "ready") void run();
      else {
        setPull(0);
        setPhase("idle");
      }
    };
    const progress = Math.min(1, pull / threshold);
    return (
      <div
        ref={box}
        data-phase={phase}
        className={cn("relative touch-pan-y overflow-y-auto overscroll-contain", className)}
        onPointerDown={(e) => {
          if (phase === "refreshing" || (box.current?.scrollTop ?? 0) > 0) return;
          start.current = e.clientY;
        }}
        onPointerMove={(e) => {
          if (start.current === null || phase === "refreshing") return;
          const d = Math.max(0, (e.clientY - start.current) * 0.5);
          setPull(Math.min(d, threshold * 1.6));
          setPhase(d >= threshold ? "ready" : d > 0 ? "pulling" : "idle");
        }}
        onPointerUp={end}
        onPointerCancel={end}
        {...props}
      >
        <button type="button" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:rounded-md focus:bg-primary focus:px-3 focus:py-1 focus:text-primary-foreground" disabled={phase === "refreshing"} onClick={() => void run()}>
          {refreshLabel}
        </button>
        <div aria-hidden className="pointer-events-none flex items-center justify-center overflow-hidden" style={{ height: pull }} data-indicator>
          <svg viewBox="0 0 24 24" className={cn("size-6 text-primary", phase === "refreshing" && "animate-spin motion-reduce:animate-none")} style={{ opacity: Math.max(0.2, progress) }}>
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" pathLength={1} strokeDasharray={phase === "refreshing" ? "0.3 0.7" : `${progress} 1`} transform="rotate(-90 12 12)" />
          </svg>
        </div>
        <p role="status" className="sr-only">{phase === "refreshing" ? refreshingLabel : ""}</p>
        {children}
      </div>
    );
  }
);
PullToRefreshWorker.displayName = "PullToRefreshWorker";
export { PullToRefreshWorker };
