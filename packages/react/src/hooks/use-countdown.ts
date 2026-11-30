"use client";

import * as React from "react";

export interface UseCountdownOptions {
  /** Start on mount. Default false. */
  autoStart?: boolean;
  /** Tick length in ms. Default 1000. */
  interval?: number;
  onComplete?: () => void;
}

export interface UseCountdownReturn {
  /** Whole seconds left, rounded up. */
  remaining: number;
  isRunning: boolean;
  start: () => void;
  pause: () => void;
  reset: (seconds?: number) => void;
}

/** Counts down from a number of seconds. Uses the clock, not tick counting, so it stays right in background tabs. */
export function useCountdown(seconds: number, { autoStart = false, interval = 1000, onComplete }: UseCountdownOptions = {}): UseCountdownReturn {
  const total = Math.max(0, seconds);
  const [leftMs, setLeftMs] = React.useState(total * 1000);
  const [isRunning, setRunning] = React.useState(autoStart && total > 0);
  const leftRef = React.useRef(total * 1000);
  const done = React.useRef(onComplete);
  done.current = onComplete;

  React.useEffect(() => {
    if (!isRunning) return;
    const end = Date.now() + leftRef.current;
    const id = setInterval(() => {
      const left = Math.max(0, end - Date.now());
      leftRef.current = left;
      setLeftMs(left);
      if (left <= 0) { clearInterval(id); setRunning(false); done.current?.(); }
    }, Math.max(10, interval));
    return () => clearInterval(id);
  }, [isRunning, interval]);

  const start = React.useCallback(() => { if (leftRef.current > 0) setRunning(true); }, []);
  const pause = React.useCallback(() => setRunning(false), []);
  const reset = React.useCallback((s?: number) => {
    const ms = Math.max(0, s ?? total) * 1000;
    leftRef.current = ms;
    setLeftMs(ms);
    setRunning(false);
  }, [total]);

  return { remaining: Math.ceil(leftMs / 1000), isRunning, start, pause, reset };
}
