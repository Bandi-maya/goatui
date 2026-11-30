"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface TimelineAnnotationMarkerProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "children"> {
  /** Short text that opens on press, for example "Pricing change". */
  text: string;
  date: string;
  kind?: "release" | "campaign" | "incident" | "note";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DOT = { release: "bg-primary", campaign: "bg-success", incident: "bg-destructive", note: "bg-muted-foreground" } as const;

/** Marker for a chart timeline. Press to show the annotation bubble above the dot. */
export const TimelineAnnotationMarker = React.forwardRef<HTMLButtonElement, TimelineAnnotationMarkerProps>(({ text, date, kind = "note", open, onOpenChange, className, ...props }, ref) => (
  <span className="relative inline-grid justify-items-center">
    {open && <span role="tooltip" className="absolute bottom-full z-10 mb-1.5 w-max max-w-48 rounded-lg border border-border bg-card px-2.5 py-1.5 text-left shadow-md"><span className="block text-xs font-semibold text-foreground">{text}</span><span className="block text-[11px] text-muted-foreground">{date}, <span className="capitalize">{kind}</span></span></span>}
    <button ref={ref} type="button" aria-expanded={!!open} aria-label={`${kind} annotation, ${date}: ${text}`} onClick={() => onOpenChange?.(!open)} onKeyDown={(e) => { if (e.key === "Escape" && open) onOpenChange?.(false); }} className={cn("grid size-5 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props}><span aria-hidden="true" className={cn("size-2.5 rounded-full ring-2 ring-background", DOT[kind])} /></button>
  </span>
));
TimelineAnnotationMarker.displayName = "TimelineAnnotationMarker";
