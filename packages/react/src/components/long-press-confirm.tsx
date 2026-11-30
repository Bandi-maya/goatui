"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LongPressConfirmProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Milliseconds the press must be held. */
  holdMs?: number;
  label?: string;
  holdingLabel?: string;
  confirmedLabel?: string;
  /** Called once when a hold completes. */
  onConfirm?: () => void;
}

/** A ring fills while the button is held; releasing early resets it. */
const LongPressConfirm = React.forwardRef<HTMLButtonElement, LongPressConfirmProps>(
  (
    {
      holdMs = 900,
      label = "Hold to confirm",
      holdingLabel = "Keep holding",
      confirmedLabel = "Confirmed",
      onConfirm,
      className,
      onPointerDown,
      onPointerUp,
      onPointerLeave,
      ...props
    },
    ref
  ) => {
    const [progress, setProgress] = React.useState(0);
    const [done, setDone] = React.useState(false);
    const raf = React.useRef<number | null>(null);
    const startT = React.useRef(0);

    const stop = React.useCallback(() => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
      raf.current = null;
    }, []);
    React.useEffect(() => stop, [stop]);

    const begin = (e: React.PointerEvent<HTMLButtonElement>) => {
      onPointerDown?.(e);
      if (done) {
        setDone(false);
        setProgress(0);
        return;
      }
      startT.current = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - startT.current) / holdMs);
        setProgress(p);
        if (p >= 1) {
          setDone(true);
          stop();
          onConfirm?.();
          return;
        }
        raf.current = requestAnimationFrame(step);
      };
      raf.current = requestAnimationFrame(step);
    };
    const cancel = () => {
      if (!done) setProgress(0);
      stop();
    };

    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          "rounded-md p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className
        )}
        style={{
          background: `conic-gradient(hsl(var(--primary)) ${progress * 360}deg, hsl(var(--secondary)) 0deg)`,
        }}
        onPointerDown={begin}
        onPointerUp={(e) => {
          onPointerUp?.(e);
          cancel();
        }}
        onPointerLeave={(e) => {
          onPointerLeave?.(e);
          cancel();
        }}
        {...props}
      >
        <span className="block rounded-[5px] bg-card px-5 py-2.5 text-sm font-semibold text-card-foreground">
          {done ? confirmedLabel : progress > 0 ? holdingLabel : label}
        </span>
      </button>
    );
  }
);
LongPressConfirm.displayName = "LongPressConfirm";

export { LongPressConfirm };
