import * as React from "react";
import { cn } from "../lib/utils";

export interface ResultOption {
  id: string;
  label: string;
  count: number;
}
export interface OptionResultBarsProps extends React.HTMLAttributes<HTMLUListElement> {
  options: ResultOption[];
  /** Largest first. */
  sort?: boolean;
  /** Emphasise the leading option. */
  highlightTop?: boolean;
  /** Show raw counts next to the percent. */
  showCount?: boolean;
  label?: string;
}

/** Response summary for a choice question: one bar per option with its share and count. Each row reads as text. */
const OptionResultBars = React.forwardRef<HTMLUListElement, OptionResultBarsProps>(
  ({ options, sort = false, highlightTop = true, showCount = true, label = "Responses", className, ...props }, ref) => {
    const total = options.reduce((a, o) => a + o.count, 0);
    const top = Math.max(0, ...options.map((o) => o.count));
    const list = sort ? [...options].sort((a, b) => b.count - a.count) : options;
    return (
      <ul ref={ref} aria-label={label} className={cn("grid gap-2.5", className)} {...props}>
        {list.map((o) => {
          const pct = total ? (o.count / total) * 100 : 0;
          const lead = highlightTop && o.count === top && top > 0;
          return (
            <li key={o.id} data-lead={lead || undefined} className="grid gap-1">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className={cn("min-w-0 truncate", lead && "font-semibold")}>{o.label}</span>
                <span className="shrink-0 tabular-nums text-muted-foreground">{Math.round(pct)}%{showCount ? ` (${o.count})` : ""}</span>
              </div>
              <div aria-hidden className="h-2 overflow-hidden rounded-full bg-muted">
                <div className={cn("h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none", lead ? "bg-primary" : "bg-foreground/35")} style={{ width: `${pct}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    );
  }
);
OptionResultBars.displayName = "OptionResultBars";
export { OptionResultBars };
