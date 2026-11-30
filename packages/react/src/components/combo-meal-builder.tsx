"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ComboSlotOption {
  id: string;
  label: string;
}

export interface ComboSlot {
  id: string;
  label: string;
  options: ComboSlotOption[];
}

const DEFAULT_SLOTS: ComboSlot[] = [
  {
    id: "main",
    label: "Main",
    options: [
      { id: "m1", label: "Veg biryani" },
      { id: "m2", label: "Paneer butter masala" },
    ],
  },
  {
    id: "side",
    label: "Side",
    options: [
      { id: "s1", label: "Butter naan" },
      { id: "s2", label: "Jeera rice" },
    ],
  },
  {
    id: "drink",
    label: "Drink",
    options: [
      { id: "d1", label: "Masala cola" },
      { id: "d2", label: "Sweet lassi" },
    ],
  },
];

const fmtIN = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;

/** Build a combo by picking one option per slot; shows the combo price when complete. */
export interface ComboMealBuilderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onComplete"> {
  slots?: ComboSlot[];
  comboPrice?: number;
  onComplete?: (selections: Record<string, string>) => void;
}

export const ComboMealBuilder = React.forwardRef<HTMLDivElement, ComboMealBuilderProps>(
  function ComboMealBuilder(
    { className, slots = DEFAULT_SLOTS, comboPrice = 399, onComplete, ...props },
    ref
  ) {
    const [selections, setSelections] = React.useState<Record<string, string>>({});
    const done = slots.every((s) => selections[s.id]);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Build your combo</h4>
        {slots.map((slot) => (
          <div key={slot.id} className="mt-3">
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-muted-foreground">
              {slot.label}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {slot.options.map((o) => {
                const active = selections[slot.id] === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      const next = { ...selections, [slot.id]: o.id };
                      setSelections(next);
                      if (slots.every((s) => next[s.id])) onComplete?.(next);
                    }}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-xs transition-colors",
                      active
                        ? "border-primary bg-primary/10 font-medium text-foreground"
                        : "border-border bg-transparent text-muted-foreground"
                    )}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <div className="mt-4 border-t border-dashed border-border pt-3">
          {done ? (
            <button
              type="button"
              className="w-full rounded-md border border-primary bg-primary px-3 py-2.5 text-sm font-medium text-primary-foreground"
            >
              Add combo · {fmtIN(comboPrice)}
            </button>
          ) : (
            <p className="text-center text-xs text-muted-foreground">
              Pick one from each row to see the combo price.
            </p>
          )}
        </div>
      </div>
    );
  }
);

export default ComboMealBuilder;
