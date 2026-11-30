"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TechnicianNoteRowProps extends Base {
  technician: string;
  note: string;
  /** Time text, for example "Mar 4, 3:10 pm". */
  at?: string;
}

/** Technician note on a repair ticket. */
export const TechnicianNoteRow = React.forwardRef<HTMLDivElement, TechnicianNoteRowProps>(({ technician, note, at, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <p className="m-0 text-sm"><span className="font-semibold text-foreground">{label ?? technician}</span>{at && <span className="text-xs tabular-nums text-muted-foreground"> {"\u00b7"} {at}</span>}</p>
    <p className="m-0 mt-0.5 break-words text-sm text-foreground">{note}</p>
  </div>
));
TechnicianNoteRow.displayName = "TechnicianNoteRow";
