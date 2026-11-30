"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlatformAnnouncedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Station name. */
  station: string;
  /** Platform text. Omit while it has not been announced. */
  platform?: string;
  /** When it was announced, as text. */
  announced?: string;
  /** Note from the operator. */
  note?: string;
}

/** A platform announced row. Station and the platform as a large bordered value, with Platform announced in words and when, or Platform not announced yet. A primary frame once announced. The values are props and nothing is looked up. */
const PlatformAnnouncedRow = React.forwardRef<HTMLDivElement, PlatformAnnouncedRowProps>(({ station, platform, announced, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border-2 bg-card p-3", platform ? "border-primary" : "border-border", className)} {...props}>
    <span aria-hidden className={cn("flex h-12 min-w-[3rem] shrink-0 items-center justify-center rounded-md border-2 px-1 font-semibold text-foreground", platform ? "border-foreground text-xl" : "border-border text-sm")}>{platform ?? "TBA"}</span>
    <div className="min-w-0"><p className="break-words text-sm font-semibold text-foreground">{station}</p><p role="status" className="text-xs font-semibold text-foreground">{platform ? `Platform ${platform}${announced ? `, announced ${announced}` : ""}` : "Platform not announced yet"}</p>{note && <p className="break-words text-xs text-muted-foreground">{note}</p>}</div>
  </div>
));
PlatformAnnouncedRow.displayName = "PlatformAnnouncedRow";

export { PlatformAnnouncedRow };
