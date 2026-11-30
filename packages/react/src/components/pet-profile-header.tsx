"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PetProfileHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  species?: string;
  breed?: string;
  age?: string;
  chips?: string[];
}

const COLORS = ["bg-primary/15 text-primary", "bg-success/15 text-success", "bg-warning/15 text-warning"];

/** Pet profile header: avatar disc, name, breed line and trait chips. */
export const PetProfileHeader = React.forwardRef<HTMLDivElement, PetProfileHeaderProps>(function PetProfileHeader(
  { className, name = "Bruno", species = "Dog", breed = "Golden Retriever", age = "3y 4m", chips = ["Neutered", "Microchipped", "Friendly"], ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3", className)} {...props}>
      <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/15 text-lg font-bold text-primary">
        {name.slice(0, 1)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-base font-semibold text-foreground">{name}</p>
        <p className="break-words text-xs text-muted-foreground">{species} · {breed} · {age}</p>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {chips.map((c, i) => (
            <span key={c} className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", COLORS[i % COLORS.length])}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
});
