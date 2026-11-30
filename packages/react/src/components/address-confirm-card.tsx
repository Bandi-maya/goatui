"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AddressVersion {
  id: string;
  label: string;
  lines: string[];
}

export interface AddressConfirmCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  entered?: AddressVersion;
  suggested?: AddressVersion;
  note?: string;
  onSelect?: (id: AddressVersion["id"]) => void;
}

const DEFAULT_ENTERED: AddressVersion = {
  id: "entered",
  label: "You entered",
  lines: ["plot 42, jubilee hills rd", "hyderabad 500033"],
};

const DEFAULT_SUGGESTED: AddressVersion = {
  id: "suggested",
  label: "Suggested",
  lines: ["Plot 42, Jubilee Hills Road", "Hyderabad, Telangana 500033"],
};

const AddressConfirmCard = React.forwardRef<HTMLDivElement, AddressConfirmCardProps>(
  (
    {
      className,
      entered = DEFAULT_ENTERED,
      suggested = DEFAULT_SUGGESTED,
      note = "We standardized the address for the courier.",
      onSelect,
      ...props
    },
    ref
  ) => {
    const [picked, setPicked] = React.useState(suggested.id);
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
        <h3 className="font-serif text-lg text-foreground">Confirm delivery address</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{note}</p>
        <div role="radiogroup" aria-label="Delivery address" className="mt-3 space-y-2">
          {[suggested, entered].map((v) => {
            const on = picked === v.id;
            return (
              <label
                key={v.id}
                className={cn(
                  "flex cursor-pointer items-start gap-2.5 rounded-md border p-2.5 transition-colors",
                  on ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
                )}
              >
                <input
                  type="radio"
                  name="address-confirm"
                  checked={on}
                  onChange={() => {
                    setPicked(v.id);
                    onSelect?.(v.id);
                  }}
                  className="mt-0.5 h-3.5 w-3.5 accent-current"
                />
                <span>
                  <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    {v.label}
                    {v.id === suggested.id ? (
                      <span className="ml-1 rounded-full bg-success/10 px-1.5 py-0.5 text-[10px] normal-case text-success">
                        Recommended
                      </span>
                    ) : null}
                  </span>
                  {v.lines.map((l) => (
                    <span key={l} className="block text-sm text-foreground">
                      {l}
                    </span>
                  ))}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    );
  }
);
AddressConfirmCard.displayName = "AddressConfirmCard";

export { AddressConfirmCard };
