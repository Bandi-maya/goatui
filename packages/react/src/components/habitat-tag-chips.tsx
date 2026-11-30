"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface HabitatTag { id: string; name: string }
export interface HabitatTagChipsProps extends Base {
  habitats: HabitatTag[];
  /** Selected ids. */
  value: string[];
  onValueChange: (value: string[]) => void;
}

/** Habitat chips you can toggle, such as Wetland or Forest. Each chip is a toggle button. */
export const HabitatTagChips = React.forwardRef<HTMLDivElement, HabitatTagChipsProps>(({ habitats, value, onValueChange, className, label, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={label ?? "Habitat"} className={cn("flex w-full max-w-lg flex-wrap gap-2", className)} {...props}>
    {habitats.map((h) => { const on = value.includes(h.id); return (
      <button key={h.id} type="button" aria-pressed={on} onClick={() => onValueChange(on ? value.filter((x) => x !== h.id) : [...value, h.id])} className={cn("inline-flex h-8 appearance-none items-center rounded-full border px-3 text-xs font-semibold transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary/10 text-foreground" : "border-border bg-card text-muted-foreground hover:bg-muted")}>{on && <span aria-hidden className="mr-1">{"\u2713"}</span>}{h.name}</button>); })}
  </div>
));
HabitatTagChips.displayName = "HabitatTagChips";
