"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SeamAllowanceNoteRowProps extends Base {
  /** Allowance amount. */
  allowance: number;
  /** Unit text, default "cm". */
  unit?: string;
  /** Where it applies, for example "Side seams". */
  where: string;
  note?: string;
}

/** Seam allowance note. The amount and place are written together. */
export const SeamAllowanceNoteRow = React.forwardRef<HTMLDivElement, SeamAllowanceNoteRowProps>(({ allowance, unit = "cm", where, note, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? where}</p>
      {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
    </div>
    <p className="m-0 shrink-0 text-sm font-bold tabular-nums text-foreground">{allowance} {unit} seam</p>
  </div>
));
SeamAllowanceNoteRow.displayName = "SeamAllowanceNoteRow";
