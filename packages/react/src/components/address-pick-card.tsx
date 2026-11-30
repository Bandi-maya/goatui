"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface SavedAddress { id: string; name: string; lines: string[]; phone?: string; isDefault?: boolean }
export interface AddressPickCardProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  addresses: SavedAddress[];
  value: string | null;
  onValueChange: (id: string) => void;
  onAddNew?: () => void;
  onEdit?: (id: string) => void;
}

/** Saved addresses as radio cards, with edit and add new actions. */
export const AddressPickCard = React.forwardRef<HTMLDivElement, AddressPickCardProps>(({ addresses, value, onValueChange, onAddNew, onEdit, className, label, ...props }, ref) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const j = (i + d + addresses.length) % addresses.length;
    onValueChange(addresses[j].id); refs.current[j]?.focus();
  };
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
      <div role="radiogroup" aria-label={label ?? "Delivery address"} className="grid gap-2">
        {addresses.map((a, i) => {
          const on = a.id === value;
          return (
            <div key={a.id} className={cn("flex items-stretch rounded-xl border bg-card", on ? "border-primary" : "border-border")}>
              <button ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on} tabIndex={on || (value === null && i === 0) ? 0 : -1} onClick={() => onValueChange(a.id)} onKeyDown={(e) => onKey(e, i)} className="box-border grid min-w-0 flex-1 appearance-none gap-0.5 rounded-xl border-0 bg-transparent p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="flex items-center gap-2 text-sm font-semibold text-foreground">{a.name}{a.isDefault && <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">Default</span>}</span>
                {a.lines.map((l) => <span key={l} className="text-xs text-muted-foreground">{l}</span>)}
                {a.phone && <span className="text-xs tabular-nums text-muted-foreground">{a.phone}</span>}
              </button>
              {onEdit && <button type="button" onClick={() => onEdit(a.id)} aria-label={`Edit ${a.name}`} className="m-2 h-7 shrink-0 appearance-none self-start rounded-md border-0 bg-transparent px-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Edit</button>}
            </div>
          );
        })}
      </div>
      {onAddNew && <button type="button" onClick={onAddNew} className="h-9 appearance-none rounded-xl border border-dashed border-border bg-transparent text-xs font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Add a new address</button>}
    </div>
  );
});
AddressPickCard.displayName = "AddressPickCard";
