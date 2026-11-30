"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ClaimPhotoEvidenceSlotRowProps extends Base {
  /** What the photo shows, for example "Water damage, wide shot". */
  slotName: string;
  /** True once a photo is attached. */
  filled: boolean;
  /** File name of the attached photo. */
  fileName?: string;
  onAdd?: () => void;
}

/** Claim photo evidence slot. Says Added or Missing. */
export const ClaimPhotoEvidenceSlotRow = React.forwardRef<HTMLDivElement, ClaimPhotoEvidenceSlotRowProps>(({ slotName, filled, fileName, onAdd, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? slotName}</p>
        <p className="m-0 truncate text-xs text-muted-foreground">{filled ? fileName ?? "Photo attached" : "No photo yet"}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", filled ? "bg-success/15" : "bg-warning/20")}>{filled ? "Added" : "Missing"}</span>
      {onAdd && !filled && <button type="button" onClick={onAdd} aria-label={`Add photo for ${slotName}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Add</button>}
    </div>
  );
});
ClaimPhotoEvidenceSlotRow.displayName = "ClaimPhotoEvidenceSlotRow";
