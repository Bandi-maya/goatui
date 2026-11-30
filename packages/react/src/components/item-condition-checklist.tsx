"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ConditionItem { id: string; label: string; checked: boolean; /** Must be checked to continue. */ required?: boolean }

export interface ItemConditionChecklistProps extends Omit<LoaderBaseProps, "children" | "onChange" | "onToggle"> {
  items: ConditionItem[];
  onToggle: (id: string) => void;
  onContinue?: () => void;
  continueLabel?: string;
}

/** Confirm the item is returnable: tags attached, unused, original packaging. Continue unlocks when required items are checked. */
export const ItemConditionChecklist = React.forwardRef<HTMLDivElement, ItemConditionChecklistProps>(({ items, onToggle, onContinue, continueLabel = "Continue", className, label, ...props }, ref) => {
  const uid = React.useId();
  const missing = items.filter((i) => i.required && !i.checked).length;
  return (
    <div ref={ref} role="group" aria-label={label ?? "Item condition"} className={cn("box-border grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <ul className="m-0 grid list-none gap-2 p-0">
        {items.map((i) => (
          <li key={i.id} className="flex items-center gap-2"><input id={`${uid}-${i.id}`} type="checkbox" checked={i.checked} onChange={() => onToggle(i.id)} className="size-4 accent-primary" /><label htmlFor={`${uid}-${i.id}`} className="text-sm text-foreground">{i.label}{i.required && <span className="text-destructive"> *</span>}</label></li>
        ))}
      </ul>
      {onContinue && <button type="button" disabled={missing > 0} onClick={onContinue} className="h-9 appearance-none rounded-lg border-0 bg-primary px-4 text-sm font-semibold text-primary-foreground transition-transform active:scale-95 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 motion-reduce:active:scale-100">{missing > 0 ? `${missing} to confirm` : continueLabel}</button>}
    </div>
  );
});
ItemConditionChecklist.displayName = "ItemConditionChecklist";
