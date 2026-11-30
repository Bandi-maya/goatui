"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BreedOption {
  id: string;
  name: string;
  size: string;
  energy: string;
  goodWith: string;
}

const DEFAULT_BREEDS: BreedOption[] = [
  { id: "indie", name: "Indie (Desi)", size: "Medium", energy: "Moderate", goodWith: "Families, apartments" },
  { id: "lab", name: "Labrador", size: "Large", energy: "High", goodWith: "Kids, other dogs" },
  { id: "shih", name: "Shih Tzu", size: "Small", energy: "Low", goodWith: "Seniors, small homes" },
];

/** Breed single-select with a trait preview of the chosen breed. */
export interface BreedPickerCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  heading?: string;
  breeds?: BreedOption[];
  defaultSelectedId?: string;
  onChange?: (breedId: string) => void;
}

export const BreedPickerCard = React.forwardRef<HTMLDivElement, BreedPickerCardProps>(
  function BreedPickerCard(
    {
      className,
      heading = "Which breed fits you?",
      breeds = DEFAULT_BREEDS,
      defaultSelectedId = "indie",
      onChange,
      ...props
    },
    ref
  ) {
    const [selected, setSelected] = React.useState(defaultSelectedId);
    const current = breeds.find((b) => b.id === selected);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">{heading}</h4>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {breeds.map((b) => (
            <button
              key={b.id}
              type="button"
              aria-pressed={selected === b.id}
              onClick={() => {
                setSelected(b.id);
                onChange?.(b.id);
              }}
              className={cn(
                "rounded-full border px-2.5 py-1 text-xs transition-colors",
                selected === b.id
                  ? "border-primary bg-primary/10 font-medium text-foreground"
                  : "border-border bg-transparent text-muted-foreground"
              )}
            >
              {b.name}
            </button>
          ))}
        </div>
        {current && (
          <dl className="mt-3 space-y-1.5 border-t border-dashed border-border pt-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Size</dt>
              <dd className="text-foreground">{current.size}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Energy</dt>
              <dd className="text-foreground">{current.energy}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Good with</dt>
              <dd className="text-foreground">{current.goodWith}</dd>
            </div>
          </dl>
        )}
      </div>
    );
  }
);

export default BreedPickerCard;
