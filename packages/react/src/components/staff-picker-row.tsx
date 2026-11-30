"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  nextLabel?: string;
}

export interface StaffPickerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  staff?: StaffMember[];
  anyLabel?: string;
  onSelect?: (id: StaffMember["id"] | "any") => void;
}

const DEFAULT_STAFF: StaffMember[] = [
  { id: "st-1", name: "Arjun", role: "Senior stylist", nextLabel: "Free at 2:30" },
  { id: "st-2", name: "Meena", role: "Color specialist", nextLabel: "Free at 3:00" },
  { id: "st-3", name: "Rafiq", role: "Barber", nextLabel: "Free at 2:15" },
];

function initial(name: string) {
  return name[0].toUpperCase();
}

const StaffPickerRow = React.forwardRef<HTMLDivElement, StaffPickerRowProps>(
  (
    { className, staff = DEFAULT_STAFF, anyLabel = "Anyone free", onSelect, ...props },
    ref
  ) => {
    const [picked, setPicked] = React.useState<string>("any");
    const choose = (id: string) => {
      setPicked(id);
      onSelect?.(id);
    };
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="font-serif text-lg text-foreground">Who should take care of you?</h3>
        <div
          role="radiogroup"
          aria-label="Staff member"
          className="mt-3 flex gap-2 overflow-x-auto pb-1"
        >
          {[{ id: "any", name: anyLabel, role: "Fastest option", nextLabel: "Soonest slot" } as StaffMember, ...staff].map(
            (s) => {
              const on = picked === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => choose(s.id)}
                  className={cn(
                    "flex w-28 shrink-0 flex-col items-center gap-1 rounded-md border p-3 text-center transition-colors",
                    on ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
                  )}
                >
                  <span
                    className={cn(
                      "relative flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold",
                      on ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
                    )}
                  >
                    {s.id === "any" ? "✦" : initial(s.name)}
                    {on ? (
                      <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <CheckIcon className="h-2.5 w-2.5" aria-hidden />
                      </span>
                    ) : null}
                  </span>
                  <span className="block w-full truncate text-xs font-medium text-foreground">{s.name}</span>
                  <span className="block w-full truncate text-[10px] text-muted-foreground">{s.role}</span>
                  {s.nextLabel ? (
                    <span className="block w-full truncate text-[10px] tabular-nums text-muted-foreground">
                      {s.nextLabel}
                    </span>
                  ) : null}
                </button>
              );
            }
          )}
        </div>
      </div>
    );
  }
);
StaffPickerRow.displayName = "StaffPickerRow";

export { StaffPickerRow };
