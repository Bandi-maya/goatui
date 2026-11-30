"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HotspotBeaconProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Accessible name for the beacon. */
  label: string;
  title?: string;
  description?: string;
  /** Position inside a relatively positioned parent, in percent. Omit to place it yourself. */
  x?: number;
  y?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Stop the pulse once seen. */
  pulse?: boolean;
}

/** Pulsing dot that opens a short explanation. The pulse stops for reduced motion. Escape closes the note. */
const HotspotBeacon = React.forwardRef<HTMLDivElement, HotspotBeaconProps>(({ label, title, description, x, y, open, defaultOpen = false, onOpenChange, pulse = true, className, style, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const set = (v: boolean) => { if (open === undefined) setInner(v); onOpenChange?.(v); };
  const id = React.useId();
  const placed = x !== undefined && y !== undefined;
  return (
    <div ref={ref} onKeyDown={(e) => { if (e.key === "Escape" && isOpen) { e.stopPropagation(); set(false); } }} className={cn(placed && "absolute", className)} style={placed ? { left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)", ...style } : style} {...props}>
      <button type="button" aria-label={label} aria-expanded={isOpen} aria-controls={id} onClick={() => set(!isOpen)} className="relative flex size-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {pulse && !isOpen && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-primary/50 motion-reduce:hidden" />}
        <span aria-hidden className="relative size-3 rounded-full border-2 border-background bg-primary" />
      </button>
      <div id={id} hidden={!isOpen} role="note" className="absolute left-1/2 top-full z-30 mt-2 w-56 -translate-x-1/2 rounded-xl border border-border bg-popover p-3 text-left text-popover-foreground shadow-lg">
        {title && <p className="text-sm font-semibold">{title}</p>}
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
    </div>
  );
});
HotspotBeacon.displayName = "HotspotBeacon";

export { HotspotBeacon };
