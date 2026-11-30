"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useRovingKeys } from "./creative-utils";

export interface FilterOption {
  id: string;
  name: string;
  /** CSS filter applied to the preview, e.g. "grayscale(1) contrast(1.2)". */
  css?: string;
}

export interface FilterStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  filters: readonly FilterOption[];
  /** Image every thumbnail shows. */
  previewSrc: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Horizontal strip of filter thumbnails. A radio group: arrow keys move and select. */
const FilterStrip = React.forwardRef<HTMLDivElement, FilterStripProps>(({ filters, previewSrc, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? filters[0]?.id);
  const v = value ?? inner;
  const onKeyDown = useRovingKeys({ select: true });
  const hasSel = filters.some((f) => f.id === v);
  return (
    <div ref={ref} role="radiogroup" aria-label="Filters" onKeyDown={onKeyDown} className={cn("flex gap-2 overflow-x-auto p-1", className)} {...props}>
      {filters.map((f, i) => {
        const on = f.id === v;
        return (
          <button key={f.id} type="button" role="radio" aria-checked={on} data-roving tabIndex={on || (!hasSel && i === 0) ? 0 : -1} onClick={() => { if (value === undefined) setInner(f.id); onValueChange?.(f.id); }}
            className={cn("flex w-16 shrink-0 cursor-pointer flex-col items-center gap-1 rounded-lg p-1 text-[11px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-primary/10 text-foreground ring-2 ring-primary" : "text-muted-foreground hover:text-foreground")}>
            <img src={previewSrc} alt="" loading="lazy" style={{ filter: f.css }} className="size-14 rounded-md object-cover" />
            {f.name}
          </button>
        );
      })}
    </div>
  );
});
FilterStrip.displayName = "FilterStrip";

export { FilterStrip };
