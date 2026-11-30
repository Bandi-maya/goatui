"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface AudienceSegment {
  id: string;
  name: string;
  size: number;
}
export interface AudienceChipListProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  segments: AudienceSegment[];
  selected: string[];
  onSelectedChange: (ids: string[]) => void;
}

const compact = (n: number) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

/** Multi-select chips for audience segments with sizes and a combined reach total. */
export const AudienceChipList = React.forwardRef<HTMLDivElement, AudienceChipListProps>(({ segments, selected, onSelectedChange, className, label = "Audience segments", ...props }, ref) => {
  const reach = segments.filter((s) => selected.includes(s.id)).reduce((n, s) => n + s.size, 0);
  return (
    <div ref={ref} role="group" aria-label={label} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
      <div className="flex flex-wrap gap-1.5">
        {segments.map((s) => {
          const on = selected.includes(s.id);
          return (
            <button key={s.id} type="button" aria-pressed={on} onClick={() => onSelectedChange(on ? selected.filter((x) => x !== s.id) : [...selected, s.id])} className={cn("inline-flex appearance-none items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-[background-color,transform] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted")}>
              {s.name}<span className={cn("tabular-nums", on ? "text-primary-foreground/80" : "text-muted-foreground")}>{compact(s.size)}</span>
            </button>
          );
        })}
      </div>
      <p className="m-0 text-xs text-muted-foreground" aria-live="polite">Reach <span className="font-semibold tabular-nums text-foreground">{compact(reach)}</span> (segments may overlap)</p>
    </div>
  );
});
AudienceChipList.displayName = "AudienceChipList";
