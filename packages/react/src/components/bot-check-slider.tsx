"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AuCheck, AuShield } from "./auth-extras-shared";

export interface BotCheckSliderProps {
  /** Fraction of the track the handle must pass to verify. */
  threshold?: number;
  onVerified?: () => void;
  label?: string;
  className?: string;
}

/* CAPTCHA-free human check: slide the handle all the way across. */
const BotCheckSlider = React.forwardRef<HTMLDivElement, BotCheckSliderProps>(
  ({ threshold = 0.9, onVerified, label = "Slide to verify you are human", className }, ref) => {
    const [pos, setPos] = React.useState(0);
    const [verified, setVerified] = React.useState(false);
    const [dragging, setDragging] = React.useState(false);
    const trackRef = React.useRef<HTMLDivElement>(null);

    const complete = (v: number) => {
      const next = Math.max(0, Math.min(1, v));
      setPos(next);
      if (next >= threshold && !verified) {
        setVerified(true);
        setPos(1);
        onVerified?.();
      }
    };

    const onPointerMove = (e: React.PointerEvent) => {
      if (!dragging || verified) return;
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0) return;
      complete((e.clientX - rect.left) / rect.width);
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
      if (verified) return;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") complete(pos + 0.1);
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") complete(pos - 0.1);
      if (e.key === "End") complete(1);
      if (e.key === "Home") complete(0);
    };

    return (
      <div ref={ref} className={cn("rounded-xl border border-border bg-card p-4", className)}>
        <div className="flex items-center gap-2 pb-2.5">
          <span className="text-muted-foreground">{verified ? <AuCheck /> : <AuShield />}</span>
          <p className="text-xs font-medium text-foreground" data-testid="bot-check-status">
            {verified ? "Verified" : label}
          </p>
        </div>
        <div
          ref={trackRef}
          className="relative h-9 rounded-full bg-muted"
          onPointerMove={onPointerMove}
          onPointerUp={() => {
            setDragging(false);
            if (!verified) setPos(0);
          }}
        >
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 rounded-full bg-primary/25"
            style={{ width: `${Math.round(pos * 100)}%` }}
          />
          <button
            type="button"
            role="slider"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos * 100)}
            aria-disabled={verified}
            onPointerDown={() => setDragging(true)}
            onKeyDown={onKeyDown}
            className={cn(
              "absolute top-1 flex h-7 w-10 items-center justify-center rounded-full border border-border bg-background shadow",
              verified ? "cursor-default" : "cursor-grab",
            )}
            style={{ left: `calc(${Math.round(pos * 100)}% - ${Math.round(pos * 44)}px + 4px)` }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    );
  },
);
BotCheckSlider.displayName = "BotCheckSlider";
export { BotCheckSlider };
