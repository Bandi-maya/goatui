"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { PlusIcon } from "../lib/select-shared";

export interface MenuItemRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  name?: string;
  description?: string;
  /** Display price, e.g. "$14.50". */
  price?: string;
  /** Dietary tags, e.g. ["Vegan", "GF"]. */
  dietaryTags?: string[];
  imageUrl?: string;
  onAdd?: () => void;
}

/** Menu item row: name, description and dietary tags with price and an add button. */
export const MenuItemRow = React.forwardRef<HTMLDivElement, MenuItemRowProps>(function MenuItemRow(
  { className, name, description, price, dietaryTags, imageUrl, onAdd, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-start gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      {imageUrl && <img alt="" src={imageUrl} className="size-14 shrink-0 rounded-lg bg-muted object-cover" />}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{name}</p>
        {description && <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p>}
        {dietaryTags && dietaryTags.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1">
            {dietaryTags.map((t) => (
              <span key={t} className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">{t}</span>
            ))}
          </div>
        )}
      </div>
      {price && <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{price}</p>}
      {onAdd && (
        <button
          type="button"
          aria-label={`Add ${name ?? "item"}`}
          onClick={onAdd}
          className={cn("mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}
        >
          <PlusIcon size={13} />
        </button>
      )}
    </div>
  );
});
