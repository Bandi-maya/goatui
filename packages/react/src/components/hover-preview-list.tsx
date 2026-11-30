"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface HoverPreviewItem {
  id: string;
  title: React.ReactNode;
  /** Shown in the preview pane while the row is hovered or focused. */
  preview: React.ReactNode;
}

export interface HoverPreviewListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: HoverPreviewItem[];
  /** Preview pane position. */
  previewSide?: "end" | "bottom";
  onSelect?: (id: string) => void;
}

/** List where hovering or focusing a row shows its preview beside the list. */
const HoverPreviewList = React.forwardRef<HTMLDivElement, HoverPreviewListProps>(
  ({ items, previewSide = "end", onSelect, className, ...props }, ref) => {
    const [id, setId] = React.useState(items[0]?.id);
    const current = items.find((i) => i.id === id) ?? items[0];
    return (
      <div ref={ref} className={cn("grid gap-4", previewSide === "end" ? "sm:grid-cols-2" : "grid-cols-1", className)} {...props}>
        <ul className="divide-y divide-border rounded-lg border border-border">
          {items.map((it) => (
            <li key={it.id}>
              <button
                type="button"
                aria-describedby="goat-hover-preview"
                data-active={current?.id === it.id}
                onPointerEnter={() => setId(it.id)}
                onFocus={() => setId(it.id)}
                onClick={() => onSelect?.(it.id)}
                className="w-full px-4 py-3 text-left text-sm transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none data-[active=true]:bg-accent"
              >
                {it.title}
              </button>
            </li>
          ))}
        </ul>
        <div id="goat-hover-preview" data-preview aria-live="polite" className="rounded-lg border border-border bg-card p-4 text-sm text-card-foreground">
          {current?.preview}
        </div>
      </div>
    );
  }
);
HoverPreviewList.displayName = "HoverPreviewList";
export { HoverPreviewList };
