"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { HoverPanel } from "../lib/overlay-utils";

export interface MapPreviewTooltipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** The inline trigger, usually a place name. */
  children: React.ReactElement;
  title: string;
  detail?: string;
  /** Custom preview, for example an image. Defaults to a plain grid with a pin. */
  preview?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** A tooltip that carries a small map preview. */
const MapPreviewTooltip = React.forwardRef<HTMLSpanElement, MapPreviewTooltipProps>(({ children, title, detail, preview, open, onOpenChange, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex", className)} {...props}>
    <HoverPanel
      open={open}
      onOpenChange={onOpenChange}
      trigger={children}
      panelClassName="pointer-events-none w-56 overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-lg"
      panel={
        <>
          <span className="relative block h-24 w-full bg-secondary" aria-hidden="true">
            {preview ?? (
              <>
                <i className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:20px_20px]" />
                <i className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/30" />
              </>
            )}
          </span>
          <span className="block p-3">
            <strong className="block text-sm">{title}</strong>
            {detail ? <span className="text-xs text-muted-foreground">{detail}</span> : null}
          </span>
        </>
      }
    />
  </span>
));
MapPreviewTooltip.displayName = "MapPreviewTooltip";

export { MapPreviewTooltip };
