"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface StudMarkerNoteRowProps extends Base {
  /** Distance from the reference point. */
  distance: number;
  /** Reference point, for example "left corner". */
  from: string;
  /** Unit text, default "cm". */
  unit?: string;
  note?: string;
}

/** Wall stud marker note. The position is written out in words. */
export const StudMarkerNoteRow = React.forwardRef<HTMLDivElement, StudMarkerNoteRowProps>(({ distance, from, unit = "cm", note, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-muted text-xs font-bold text-foreground">|</span>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{label ?? "Stud"} at {distance} {unit} from {from}</p>
      {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
    </div>
  </div>
));
StudMarkerNoteRow.displayName = "StudMarkerNoteRow";
