"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RotateFlipToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  onRotateCw?: () => void;
  onRotateCcw?: () => void;
  onFlipHorizontal?: () => void;
  onFlipVertical?: () => void;
}

/** Rotate and flip toolbar: transform actions for the editor. */
export const RotateFlipToolbar = React.forwardRef<HTMLDivElement, RotateFlipToolbarProps>(function RotateFlipToolbar(
  { className, onRotateCw, onRotateCcw, onFlipHorizontal, onFlipVertical, ...props }, ref
) {
  const btn = "flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted motion-reduce:transition-none";
  return (
    <div ref={ref} role="toolbar" aria-label="Rotate and flip" className={cn("flex w-fit gap-1 rounded-xl border border-border bg-card p-1", className)} {...props}>
      <button type="button" aria-label="Rotate counterclockwise" onClick={onRotateCcw} className={cn(btn, FOCUS_RING)}>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 6.5A5.5 5.5 0 1 1 2.5 10" /><path d="M2.5 3.5v3h3" /></svg>
      </button>
      <button type="button" aria-label="Rotate clockwise" onClick={onRotateCw} className={cn(btn, FOCUS_RING)}>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13.5 6.5A5.5 5.5 0 1 0 13.5 10" /><path d="M13.5 3.5v3h-3" /></svg>
      </button>
      <span aria-hidden="true" className="mx-0.5 w-px self-stretch bg-border" />
      <button type="button" aria-label="Flip horizontal" onClick={onFlipHorizontal} className={cn(btn, FOCUS_RING)}>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2v12" strokeDasharray="2.5 2.5" /><path d="M5 4 2.5 8 5 12V4ZM11 4l2.5 4L11 12V4Z" /></svg>
      </button>
      <button type="button" aria-label="Flip vertical" onClick={onFlipVertical} className={cn(btn, FOCUS_RING)}>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 8h12" strokeDasharray="2.5 2.5" /><path d="m4 5 4-2.5L12 5H4ZM4 11l4 2.5L12 11H4Z" /></svg>
      </button>
    </div>
  );
});
