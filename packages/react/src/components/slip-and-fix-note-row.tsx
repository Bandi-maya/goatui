"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SlipAndFixNoteRowProps extends Base {
  /** What went wrong. */
  slip: string;
  /** How it was fixed, or empty while open. */
  fix?: string;
}

/** Mistake and fix note. The two parts are labeled Slip and Fix. */
export const SlipAndFixNoteRow = React.forwardRef<HTMLDivElement, SlipAndFixNoteRowProps>(({ slip, fix, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <p className="m-0 break-words text-sm text-foreground"><span className="mr-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Slip"}</span>{slip}</p>
    <p className="m-0 mt-1 break-words text-sm text-foreground"><span className="mr-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Fix</span>{fix ?? "Not fixed yet"}</p>
  </div>
));
SlipAndFixNoteRow.displayName = "SlipAndFixNoteRow";
