"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RoleBriefingNoteRowProps extends Base {
  role: string;
  /** Briefing text. */
  note: string;
  /** Who wrote it or when, as text. */
  updated?: string;
}

/** Role briefing note shown to a volunteer before the shift. */
export const RoleBriefingNoteRow = React.forwardRef<HTMLDivElement, RoleBriefingNoteRowProps>(({ role, note, updated, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? role}</p>
      <p className="m-0 mt-0.5 break-words text-sm text-foreground">{note}</p>
      {updated && <p className="m-0 mt-1 text-xs text-muted-foreground">{updated}</p>}
    </div>
  );
});
RoleBriefingNoteRow.displayName = "RoleBriefingNoteRow";
