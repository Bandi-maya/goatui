"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshousePinchoutsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pinch-outs pinched. */
  pinched: number;
  /** Pinch-outs to pinch. */
  pinchouts: number;
}


/** A pinch-outs row. A stem tip for each pinch-out to pinch, solid with a tick for one pinched and an outline for one waiting, and a line in words (Pinch-outs 2 of 8 pinch-outs pinched). Counts are props from the bench, display only, nothing is advised. */
const GlasshousePinchoutsRow = React.forwardRef<HTMLDivElement, GlasshousePinchoutsRowProps>(({pinched, pinchouts, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(pinchouts, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < pinched ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < pinched ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 18 V9" /><path d="M5 2.5 L10 9 L15 2.5" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Pinch-outs ${pinched} of ${pinchouts} pinch-outs pinched`}</p>
    </div>
  );
});
GlasshousePinchoutsRow.displayName = "GlasshousePinchoutsRow";

export { GlasshousePinchoutsRow };
