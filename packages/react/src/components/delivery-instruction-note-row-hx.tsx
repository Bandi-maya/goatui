"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DeliveryInstructionNoteRowPropsHx extends Base {
  /** The note left for the courier. */
  instruction: string;
  onEdit?: () => void;
}

/** Delivery instruction note row with an edit button. */
export const DeliveryInstructionNoteRowHx = React.forwardRef<HTMLDivElement, DeliveryInstructionNoteRowPropsHx>(({ instruction, onEdit, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Delivery instructions"}</p>
        <p className="m-0 break-words text-sm text-foreground">{instruction}</p>
      </div>
      {onEdit && <button type="button" onClick={onEdit} aria-label="Edit delivery instructions" className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Edit</button>}
    </div>
  );
});
DeliveryInstructionNoteRowHx.displayName = "DeliveryInstructionNoteRowHx";
