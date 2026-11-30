"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoldButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Called once the hold completes. */
  onConfirm?: () => void;
  /** Hold length in ms. Default 1000. */
  duration?: number;
  doneLabel?: React.ReactNode;
  hint?: React.ReactNode;
}

/** Press and hold to confirm a destructive action. Releasing early cancels. Space and Enter work too. */
const HoldButton = React.forwardRef<HTMLButtonElement, HoldButtonProps>(
  ({ onConfirm, duration = 1000, doneLabel = "Done", hint = "Press and hold. Letting go early cancels.", children, className, ...props }, ref) => {
    const id = React.useId();
    const [fill, setFill] = React.useState(0);
    const [done, setDone] = React.useState(false);
    const raf = React.useRef(0);
    const start = React.useRef(0);
    const holding = React.useRef(false);
    const reset = React.useRef<ReturnType<typeof setTimeout>>(undefined);

    const cancel = () => {
      holding.current = false;
      cancelAnimationFrame(raf.current);
      setFill(0);
    };
    const begin = () => {
      if (done || holding.current) return;
      holding.current = true;
      start.current = performance.now();
      const tick = (t: number) => {
        if (!holding.current) return;
        const p = Math.min(1, (t - start.current) / duration);
        setFill(p);
        if (p >= 1) {
          holding.current = false;
          setDone(true);
          onConfirm?.();
          reset.current = setTimeout(() => {
            setDone(false);
            setFill(0);
          }, 2200);
        } else raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    };
    React.useEffect(
      () => () => {
        cancelAnimationFrame(raf.current);
        clearTimeout(reset.current);
      },
      []
    );
    return (
      <div className="inline-flex flex-col items-start gap-2">
        <button
          ref={ref}
          type="button"
          aria-describedby={id}
          onPointerDown={begin}
          onPointerUp={cancel}
          onPointerLeave={cancel}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              begin();
            }
          }}
          onKeyUp={(e) => (e.key === " " || e.key === "Enter") && cancel()}
          className={cn(
            "relative inline-flex min-h-11 cursor-pointer select-none items-center justify-center overflow-hidden rounded-xl border border-destructive/50 bg-card px-5 text-sm font-semibold text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            className
          )}
          {...props}
        >
          <span aria-hidden className="absolute inset-y-0 left-0 bg-destructive/20" style={{ width: `${fill * 100}%` }} />
          <span className="relative">{done ? doneLabel : children}</span>
        </button>
        <span id={id} className="text-xs text-muted-foreground">
          {hint}
        </span>
      </div>
    );
  }
);
HoldButton.displayName = "HoldButton";

export { HoldButton };
