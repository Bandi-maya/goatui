import * as React from "react";
import { cn } from "../lib/utils";
import type { TrailItem } from "./folder-tabs-trail";

export interface ArrowSegmentTrailProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  items: readonly TrailItem[];
  /** Index of the current segment, 0-based. Defaults to the last. */
  current?: number;
  onSelect?: (id: string, index: number) => void;
}

const FIRST = "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)";
const REST = "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 12px 50%)";

/** Process trail of arrow-shaped segments. Passed segments are filled, the current one is emphasised. */
const ArrowSegmentTrail = React.forwardRef<HTMLElement, ArrowSegmentTrailProps>(({ items, current, onSelect, className, ...props }, ref) => {
  const cur = current ?? items.length - 1;
  return (
    <nav ref={ref} aria-label="Progress" className={cn("max-w-full overflow-x-auto", className)} {...props}>
      <ol className="m-0 list-none p-0 flex">
        {items.map((it, i) => (
          <li key={it.id} className={cn(i > 0 && "-ml-2")} style={{ zIndex: items.length - i }}>
            <button
              type="button"
              aria-current={i === cur ? "step" : undefined}
              onClick={() => onSelect?.(it.id, i)}
              style={{ clipPath: i === 0 ? FIRST : REST }}
              className={cn(
                "h-9 whitespace-nowrap pr-5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                i === 0 ? "pl-4" : "pl-7",
                i === cur ? "bg-primary font-medium text-primary-foreground" : i < cur ? "bg-accent text-accent-foreground [@media(hover:hover)]:hover:bg-muted" : "bg-muted text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
              )}
            >
              {it.label}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
});
ArrowSegmentTrail.displayName = "ArrowSegmentTrail";

export { ArrowSegmentTrail };
