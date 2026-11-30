"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CellarLocationChipProps extends Base {
  /** Place name, for example "Rack B". */
  place: string;
  /** Slot or shelf, for example "Shelf 3". */
  slot?: string;
  selected?: boolean;
  onSelect?: () => void;
}

/** Chip for where a bottle or bag is stored. Becomes a toggle button when onSelect is set. */
export const CellarLocationChip = React.forwardRef<HTMLElement, CellarLocationChipProps>(({ place, slot, selected, onSelect, className, label, ...props }, ref) => {
  const cls = cn("box-border inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold", selected ? "border-primary bg-primary/10 text-foreground" : "border-border bg-muted text-foreground", className);
  const inner = <><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden className="fill-none stroke-current" strokeWidth="2" strokeLinecap="round"><path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z" /><circle cx="12" cy="11" r="2" /></svg>{label ?? place}{slot && <span className="font-medium text-muted-foreground">{slot}</span>}</>;
  return onSelect
    ? <button ref={ref as React.Ref<HTMLButtonElement>} type="button" aria-pressed={!!selected} onClick={onSelect} className={cn(cls, "appearance-none border-0 bg-transparent p-0 transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{inner}</button>
    : <span ref={ref as React.Ref<HTMLSpanElement>} className={cls} {...(props as React.HTMLAttributes<HTMLSpanElement>)}>{inner}</span>;
});
CellarLocationChip.displayName = "CellarLocationChip";
