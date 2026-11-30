"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MixPart { id: string; label: string; value: number }

export interface RevenueMixWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  parts: readonly MixPart[];
  heading?: string;
  format?: (n: number) => string;
}

/** Share of a whole as one split bar and a legend. Hover or focus a legend row to isolate its slice. Shades come from the theme, no extra colors. */
const RevenueMixWidget = React.forwardRef<HTMLDivElement, RevenueMixWidgetProps>(({ parts, heading = "Mix", format = (n) => n.toLocaleString(), className, ...props }, ref) => {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const [hot, setHot] = React.useState<string | null>(null);
  const sorted = [...parts].sort((a, b) => b.value - a.value);
  const shade = (i: number) => ["bg-primary", "bg-primary/70", "bg-primary/45", "bg-primary/25", "bg-muted-foreground/30"][Math.min(i, 4)];
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-sm font-medium text-foreground">{heading}</p><p className="text-sm tabular-nums text-muted-foreground">{format(total)}</p></div>
      <div className="mt-3 flex h-4 gap-0.5 overflow-hidden rounded-md" role="img" aria-label={sorted.map((p) => `${p.label} ${Math.round((p.value / total) * 100)}%`).join(", ")}>
        {sorted.map((p, i) => <span key={p.id} className={cn("h-full transition-opacity duration-150", shade(i), hot && hot !== p.id && "opacity-30")} style={{ width: `${(p.value / total) * 100}%` }} />)}
      </div>
      <ul className="mt-3 flex flex-col">
        {sorted.map((p, i) => (
          <li key={p.id}>
            <button type="button" onMouseEnter={() => setHot(p.id)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(p.id)} onBlur={() => setHot(null)} className="flex min-h-9 w-full items-center gap-2 rounded-md px-1 text-left text-sm hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span aria-hidden className={cn("h-3 w-3 rounded-sm", shade(i))} />
              <span className="flex-1 truncate text-foreground">{p.label}</span>
              <span className="tabular-nums text-muted-foreground">{format(p.value)}</span>
              <span className="w-10 text-right tabular-nums text-foreground">{Math.round((p.value / total) * 100)}%</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
});
RevenueMixWidget.displayName = "RevenueMixWidget";

export { RevenueMixWidget };
