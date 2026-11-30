"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface BrewParam { id: string; name: string; value: string; unit?: string }
export interface BrewRecipeParamRowProps extends Base {
  params: BrewParam[];
  onEdit?: (id: string) => void;
}

/** Row of brew recipe numbers such as dose, water, temperature and time. Each can be edited when onEdit is set. */
export const BrewRecipeParamRow = React.forwardRef<HTMLDivElement, BrewRecipeParamRowProps>(({ params, onEdit, className, label, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={label ?? "Brew recipe"} className={cn("box-border flex w-full max-w-lg flex-wrap gap-2", className)} {...props}>
    {params.map((p) => {
      const inner = <><span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{p.name}</span><span className="block text-lg font-bold tabular-nums text-foreground">{p.value}{p.unit && <span className="ml-0.5 text-xs font-medium text-muted-foreground">{p.unit}</span>}</span></>;
      const cls = "box-border min-w-[5.5rem] flex-1 rounded-xl border border-border bg-card px-3 py-2 text-left";
      return onEdit ? <button key={p.id} type="button" onClick={() => onEdit(p.id)} aria-label={`Edit ${p.name}, ${p.value}${p.unit ? " " + p.unit : ""}`} className={cn(cls, "hover:bg-muted","appearance-none border-0 bg-transparent p-0 transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>{inner}</button> : <div key={p.id} className={cls}>{inner}</div>;
    })}
  </div>
));
BrewRecipeParamRow.displayName = "BrewRecipeParamRow";
