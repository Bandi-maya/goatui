"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type PlantHealth = "thriving" | "okay" | "thirsty" | "struggling";
export interface PlantHealthChip { id: string; plant: string; health: PlantHealth }
export interface PlantHealthChipRowProps extends Base {
  plants: PlantHealthChip[];
}

const HEALTH: Record<PlantHealth, { word: string; cls: string }> = {
  thriving: { word: "Thriving", cls: "bg-success/15 text-foreground" },
  okay: { word: "Okay", cls: "bg-muted text-foreground" },
  thirsty: { word: "Thirsty", cls: "bg-warning/20 text-foreground" },
  struggling: { word: "Struggling", cls: "bg-destructive/15 text-foreground" },
};

/** Row of plants as chips with a health word. The word carries the status, color only supports it. */
export const PlantHealthChipRow = React.forwardRef<HTMLUListElement, PlantHealthChipRowProps>(({ plants, className, label, ...props }, ref) => (
  <ul ref={ref} aria-label={label ?? "Plant health"} className={cn("m-0 flex w-full max-w-lg list-none flex-wrap gap-2 p-0", className)} {...(props as React.HTMLAttributes<HTMLUListElement>)}>
    {plants.map((p) => <li key={p.id} className={cn("inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs", HEALTH[p.health].cls)}><span className="font-semibold">{p.plant}</span><span className="text-muted-foreground">{HEALTH[p.health].word}</span></li>)}
  </ul>
));
PlantHealthChipRow.displayName = "PlantHealthChipRow";
