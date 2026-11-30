"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmallPet {
  pet: string;
  detail: string;
}

/** Rabbits, guinea pigs and the small furries. */
export interface SmallPetCareRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  pets?: SmallPet[];
}

export const SmallPetCareRow = React.forwardRef<HTMLDivElement, SmallPetCareRowProps>(
  function SmallPetCareRow(
    {
      className,
      price = "£10 a visit",
      pets = [
        { pet: "Rabbits", detail: "fresh hay, veg and a run-around check of the hutch" },
        { pet: "Guinea pigs", detail: "pellets, veggies and a listen for that happy squeak" },
        { pet: "Hamsters", detail: "food, water and a wheel check while they snooze" },
      ],
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState(0);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Small pet care</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">The small ones get the same care as the dogs, just on a smaller scale.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {pets.map((p, i) => (
            <button
              key={p.pet}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {p.pet}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {pets[picked].pet}: {pets[picked].detail}.
        </p>
      </div>
    );
  }
);

export default SmallPetCareRow;
