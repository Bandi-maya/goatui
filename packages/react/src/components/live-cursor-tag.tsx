"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface LiveCursorTagProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  name: string;
  /** Tone index 0 to 4. */
  tone?: number;
  /** Pixel position inside a relative parent. Omit to render inline. */
  x?: number;
  y?: number;
  /** Fades the tag after inactivity. */
  idle?: boolean;
}

const BG = ["bg-primary text-primary-foreground", "bg-success text-primary-foreground", "bg-warning text-foreground", "bg-destructive text-primary-foreground", "bg-muted-foreground text-background"];
const FILL = ["fill-primary", "fill-success", "fill-warning", "fill-destructive", "fill-muted-foreground"];

/** Pointer arrow with a name tag for another person's cursor. */
export const LiveCursorTag = React.forwardRef<HTMLSpanElement, LiveCursorTagProps>(({ name, tone = 0, x, y, idle, className, style, ...props }, ref) => {
  const t = tone % BG.length;
  const positioned = x !== undefined && y !== undefined;
  return (
    <span ref={ref} role="img" aria-label={`${name}'s cursor`} className={cn("pointer-events-none inline-flex items-start gap-0.5 transition-opacity duration-200 motion-reduce:transition-none", positioned && "absolute left-0 top-0", idle && "opacity-40", className)} style={positioned ? { transform: `translate(${x}px, ${y}px)`, ...style } : style} {...props}>
      <svg aria-hidden="true" width="14" height="16" viewBox="0 0 14 16" className={FILL[t]}><path d="M1 1l11 5.5-4.6 1.4L5.8 13z" /></svg>
      <span className={cn("mt-3 rounded-md rounded-tl-none px-1.5 py-0.5 text-[11px] font-semibold leading-4", BG[t])}>{name}</span>
    </span>
  );
});
LiveCursorTag.displayName = "LiveCursorTag";
