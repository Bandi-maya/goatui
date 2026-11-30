"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onPlaceChange" | "title" | "onSelect">;

export interface LessonPickupLocationRowProps extends Base {
  /** Address or place name. */
  place: string;
  /** Note for the instructor, for example "Wait by the side door". */
  note?: string;
  onPlaceChange?: () => void;
}

/** Lesson pickup location row with a Change button. */
export const LessonPickupLocationRow = React.forwardRef<HTMLDivElement, LessonPickupLocationRowProps>(({ place, note, onPlaceChange, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Pickup"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{place}</p>
        {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
      </div>
      {onPlaceChange && <button type="button" onClick={onPlaceChange} aria-label="Change pickup location" className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Change</button>}
    </div>
  );
});
LessonPickupLocationRow.displayName = "LessonPickupLocationRow";
