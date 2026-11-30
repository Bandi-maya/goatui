import * as React from "react";
import { cn } from "../lib/utils";
import type { TrailItem } from "./folder-tabs-trail";

export interface RouteTrailProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  items: readonly TrailItem[];
  onSelect?: (id: string) => void;
}

/** Route map breadcrumb: pins on a dashed line, the last pin is where you are. */
const RouteTrail = React.forwardRef<HTMLElement, RouteTrailProps>(({ items, onSelect, className, ...props }, ref) => (
  <nav ref={ref} aria-label="Breadcrumb" className={cn("max-w-full overflow-x-auto", className)} {...props}>
    <ol className="m-0 list-none p-0 relative flex min-w-max items-start gap-8 px-3 pb-1 pt-1">
      <li aria-hidden className="absolute left-5 right-5 top-[15px] border-t-2 border-dashed border-border" />
      {items.map((it, i) => {
        const here = i === items.length - 1;
        return (
          <li key={it.id} className="relative flex flex-col items-center gap-1.5">
            <button type="button" aria-current={here ? "page" : undefined} aria-label={it.label} onClick={() => onSelect?.(it.id)} className="flex h-11 w-11 -mt-3.5 items-start justify-center rounded-md pt-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className={cn("block rounded-full border-2 transition-transform duration-200", here ? "h-4 w-4 border-primary bg-primary ring-4 ring-ring/25" : "h-3 w-3 border-primary bg-background mt-0.5 [@media(hover:hover)]:hover:scale-125")} />
            </button>
            <span className={cn("-mt-1.5 text-xs", here ? "font-medium text-foreground" : "text-muted-foreground")}>{it.label}</span>
          </li>
        );
      })}
    </ol>
  </nav>
));
RouteTrail.displayName = "RouteTrail";

export { RouteTrail };
