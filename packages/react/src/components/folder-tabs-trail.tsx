"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface TrailItem {
  id: string;
  label: string;
  href?: string;
}

export interface FolderTabsTrailProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: readonly TrailItem[];
  /** Controlled current item id. Defaults to the last item. */
  value?: string;
  onValueChange?: (id: string) => void;
}

/** Breadcrumb drawn as folder tabs. The current tab sits forward, ancestors stack behind it. */
const FolderTabsTrail = React.forwardRef<HTMLElement, FolderTabsTrailProps>(({ items, value, onValueChange, className, ...props }, ref) => {
  const [cur, setCur] = useControllable(value, items[items.length - 1]?.id ?? "", onValueChange);
  return (
    <nav ref={ref} aria-label="Breadcrumb" className={cn("max-w-full overflow-x-auto", className)} {...props}>
      <ol className="m-0 list-none p-0 flex items-end border-b border-border pl-1">
        {items.map((it, i) => {
          const active = it.id === cur;
          const cls = cn(
            "relative -mb-px block whitespace-nowrap rounded-t-md border border-b-0 px-4 py-2 text-sm transition-[background-color,color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            active ? "z-10 border-border bg-background font-medium text-foreground" : "border-transparent bg-muted text-muted-foreground [@media(hover:hover)]:hover:bg-card [@media(hover:hover)]:hover:text-foreground",
            i > 0 && !active && "-ml-1"
          );
          return (
            <li key={it.id} className={cn(active && "z-10")}>
              {it.href ? (
                <a href={it.href} aria-current={active ? "page" : undefined} onClick={() => setCur(it.id)} className={cls}>{it.label}</a>
              ) : (
                <button type="button" aria-current={active ? "page" : undefined} onClick={() => setCur(it.id)} className={cls}>{it.label}</button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});
FolderTabsTrail.displayName = "FolderTabsTrail";

export { FolderTabsTrail };
