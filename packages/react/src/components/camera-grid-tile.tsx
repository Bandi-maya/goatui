"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/iot-utils";

export interface CameraGridTileProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  name: string;
  location?: string;
  status?: "live" | "offline" | "recording";
  /** Latest frame or placeholder content. */
  image?: React.ReactNode;
  motion?: boolean;
  /** Timestamp text of the latest event. */
  lastEvent?: string;
}

const LABEL = { live: "Live", offline: "Offline", recording: "Recording" } as const;

/** A camera tile for a grid. Press it to open the camera. */
const CameraGridTile = React.forwardRef<HTMLButtonElement, CameraGridTileProps>(({ name, location, status = "live", image, motion = false, lastEvent, className, ...props }, ref) => (
  <button ref={ref} type="button" aria-label={`${name}, ${LABEL[status].toLowerCase()}${motion ? ", motion detected" : ""}`} className={cn("group relative block aspect-video w-64 overflow-hidden rounded-2xl border border-border bg-secondary text-left shadow-md transition-transform active:scale-[0.98] motion-reduce:transition-none", focusRing, className)} {...props}>
    <span aria-hidden="true" className={cn("absolute inset-0 grid place-items-center text-muted-foreground", status === "offline" && "opacity-40")}>{image}</span>
    <span aria-hidden="true" className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-background/80 px-2 py-0.5 text-[11px] font-bold text-foreground">
      <span className={cn("size-2 rounded-full", status === "offline" ? "bg-muted-foreground" : "bg-destructive")} />
      {LABEL[status]}
    </span>
    {motion ? <span aria-hidden="true" className="absolute right-2 top-2 rounded-full bg-warning px-2 py-0.5 text-[11px] font-bold text-background">Motion</span> : null}
    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 p-2 pt-6 bg-background/90">
      <span className="block truncate text-sm font-semibold">{name}</span>
      <span className="block truncate text-[11px] text-muted-foreground">{[location, lastEvent].filter(Boolean).join(" · ")}</span>
    </span>
  </button>
));
CameraGridTile.displayName = "CameraGridTile";

export { CameraGridTile };
