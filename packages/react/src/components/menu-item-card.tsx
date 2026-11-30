"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PlusIcon } from "../lib/icons";

export interface DietaryTag {
  id: string;
  label: string;
}

const DEFAULT_TAGS: DietaryTag[] = [
  { id: "veg", label: "Veg" },
  { id: "gf", label: "Gluten-free" },
];

const fmtIN = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;

/** Horizontal menu item row: description, dietary tags, spice-level dots, price, add. */
export interface MenuItemCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAdd"> {
  name?: string;
  description?: string;
  price?: number;
  tags?: DietaryTag[];
  spiceLevel?: 0 | 1 | 2 | 3;
  onAdd?: () => void;
}

export const MenuItemCard = React.forwardRef<HTMLDivElement, MenuItemCardProps>(
  function MenuItemCard(
    {
      className,
      name = "Paneer tikka masala",
      description = "Charred cottage cheese in a tomato-cashew gravy, finished with cream.",
      price = 320,
      tags = DEFAULT_TAGS,
      spiceLevel = 2,
      onAdd,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "flex gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div
          aria-hidden="true"
          className="h-16 w-16 shrink-0 rounded-md bg-gradient-to-br from-warning/40 to-primary/30"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="truncate text-sm font-semibold text-foreground">{name}</p>
            <span className="shrink-0 text-sm font-semibold text-foreground tabular-nums">
              {fmtIN(price)}
            </span>
          </div>
          <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{description}</p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1">
              {tags.map((t) => (
                <span
                  key={t.id}
                  className="rounded-full bg-success/10 px-1.5 py-0.5 text-[9px] font-medium text-success"
                >
                  {t.label}
                </span>
              ))}
              {spiceLevel > 0 && (
                <span
                  role="img"
                  aria-label={`Spice level ${spiceLevel} of 3`}
                  className="ml-1 inline-flex items-center gap-0.5"
                >
                  {[1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        i <= spiceLevel ? "bg-destructive" : "bg-border"
                      )}
                    />
                  ))}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={onAdd}
              aria-label={`Add ${name}`}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-primary bg-primary text-primary-foreground"
            >
              <PlusIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }
);

export default MenuItemCard;
