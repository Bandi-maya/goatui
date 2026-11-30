"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PetOption {
  id: string;
  name: string;
  species: string;
}

const DEFAULT_PETS: PetOption[] = [
  { id: "bruno", name: "Bruno", species: "Dog" },
  { id: "milo", name: "Milo", species: "Cat" },
  { id: "peanut", name: "Peanut", species: "Rabbit" },
];

/** Avatar row to switch the active pet. */
export interface PetSwitcherRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  pets?: PetOption[];
  defaultActiveId?: string;
  onChange?: (petId: string) => void;
}

export const PetSwitcherRow = React.forwardRef<HTMLDivElement, PetSwitcherRowProps>(
  function PetSwitcherRow(
    { className, pets = DEFAULT_PETS, defaultActiveId = "bruno", onChange, ...props },
    ref
  ) {
    const [active, setActive] = React.useState(defaultActiveId);

    return (
      <div
        ref={ref}
        role="tablist"
        aria-label="Switch pet"
        className={cn(
          "flex items-center gap-2 overflow-x-auto rounded-md border border-border bg-card p-3 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {pets.map((p) => {
          const selected = active === p.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActive(p.id);
                onChange?.(p.id);
              }}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full border py-1 pl-1 pr-3 transition-colors",
                selected ? "border-primary bg-primary/10" : "border-border bg-transparent"
              )}
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                {p.name.charAt(0)}
              </span>
              <span className="text-left">
                <span className="block text-xs font-medium text-foreground">{p.name}</span>
                <span className="block text-[10px] text-muted-foreground">{p.species}</span>
              </span>
            </button>
          );
        })}
      </div>
    );
  }
);

export default PetSwitcherRow;
