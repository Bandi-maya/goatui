"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon, XIcon } from "../lib/icons";

export interface CompareItem {
  id: string;
  name: string;
  price: string;
}

export interface CompareTrayProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: CompareItem[];
  maxItems?: number;
  onRemove?: (id: CompareItem["id"]) => void;
  onCompare?: (ids: CompareItem["id"][]) => void;
}

const DEFAULT_ITEMS: CompareItem[] = [
  { id: "cp-1", name: "Linen shirt - ivory", price: "Rs 1,899" },
  { id: "cp-2", name: "Oxford shirt - sky", price: "Rs 2,199" },
  { id: "cp-3", name: "Poplin shirt - sand", price: "Rs 1,699" },
];

const CompareTray = React.forwardRef<HTMLDivElement, CompareTrayProps>(
  ({ className, items = DEFAULT_ITEMS, maxItems = 4, onRemove, onCompare, ...props }, ref) => {
    if (items.length === 0) return null;
    return (
      <div
        ref={ref}
        role="region"
        aria-label="Compare tray"
        className={cn(
          "flex w-full max-w-full items-center gap-2 rounded-md border border-border bg-card p-2",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <ul className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex shrink-0 items-center gap-1.5 rounded-full border border-border py-1 pl-2.5 pr-1"
            >
              <span className="max-w-32 truncate text-xs text-foreground">{item.name}</span>
              <span className="text-[10px] tabular-nums text-muted-foreground">{item.price}</span>
              <button
                type="button"
                aria-label={`Remove ${item.name} from compare`}
                onClick={() => onRemove?.(item.id)}
                className="rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <XIcon className="h-3 w-3" aria-hidden />
              </button>
            </li>
          ))}
          {items.length < maxItems ? (
            <li className="shrink-0 text-[10px] text-muted-foreground">
              {maxItems - items.length} slot{maxItems - items.length === 1 ? "" : "s"} left
            </li>
          ) : null}
        </ul>
        <button
          type="button"
          disabled={items.length < 2}
          onClick={() => onCompare?.(items.map((i) => i.id))}
          className="inline-flex shrink-0 items-center gap-1 rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40"
        >
          Compare {items.length}
          <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
    );
  }
);
CompareTray.displayName = "CompareTray";

export { CompareTray };
