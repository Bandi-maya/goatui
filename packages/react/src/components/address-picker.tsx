"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, PlusIcon } from "../lib/select-shared";

export interface AddressOption {
  id: string;
  label?: string;
  line1: string;
  line2?: string;
  city?: string;
  postalCode?: string;
  phone?: string;
}

export interface AddressPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  addresses?: AddressOption[];
  value?: string;
  defaultValue?: string;
  onSelect?: (id: string) => void;
  onAddNew?: () => void;
  addLabel?: string;
}

/** Address picker: saved addresses as a radio list with an add-new action. */
export const AddressPicker = React.forwardRef<HTMLDivElement, AddressPickerProps>(function AddressPicker(
  { className, title = "Delivery address", addresses = [], value, defaultValue, onSelect, onAddNew, addLabel = "Add a new address", ...props }, ref
) {
  const [sel, setSel] = useControllable<string | undefined>(value, defaultValue, onSelect ? (v) => { if (v !== undefined) onSelect(v); } : undefined);

  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      <div role="radiogroup" aria-label={title} className="grid gap-2">
        {addresses.map((a) => {
          const on = sel === a.id;
          return (
            <button
              key={a.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setSel(a.id)}
              className={cn("rounded-xl border p-4 text-left transition-colors", FOCUS_RING, on ? "border-primary/60 bg-primary/5" : "border-border bg-card hover:bg-muted/60")}
            >
              <span className="flex items-center gap-2">
                <span aria-hidden className={cn("grid size-4 shrink-0 place-items-center rounded-full border", on ? "border-primary" : "border-input")}>
                  {on && <span className="size-2 rounded-full bg-primary" />}
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {a.label ?? a.line1}
                  {a.label && <span className="ms-2 rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">{a.label}</span>}
                </span>
              </span>
              <span className="mt-1 block ps-6 text-xs text-muted-foreground">
                {a.label && <>{a.line1}<br /></>}
                {a.line2 && <>{a.line2}<br /></>}
                {a.city}{a.city && a.postalCode && " "}{a.postalCode}
                {a.phone && <><br /><span className="tabular-nums">{a.phone}</span></>}
              </span>
            </button>
          );
        })}
      </div>
      {onAddNew && (
        <button type="button" onClick={onAddNew} className={cn("mt-2 inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-dashed border-border px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", FOCUS_RING)}>
          <PlusIcon /> {addLabel}
        </button>
      )}
    </div>
  );
});
