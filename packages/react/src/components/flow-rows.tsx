import * as React from "react";
import { cn } from "../lib/utils";
import { tone as toneColor, type GoatTone } from "../lib/gallery-utils";

export interface FlowLink {
  from: string;
  to: string;
  value: number;
  tone?: GoatTone;
}

export interface FlowRowsProps extends React.HTMLAttributes<HTMLUListElement> {
  links: FlowLink[];
  formatValue?: (n: number) => string;
  /** Group rows by source and show the source total once. */
  groupBySource?: boolean;
}

/** Light Sankey: each row reads source, a bar sized by flow, then target. Rows sort by source, then by size. */
const FlowRows = React.forwardRef<HTMLUListElement, FlowRowsProps>(
  ({ links, formatValue = (n) => n.toLocaleString("en-US"), groupBySource = true, className, ...props }, ref) => {
    const max = Math.max(1, ...links.map((l) => l.value));
    const sources = Array.from(new Set(links.map((l) => l.from)));
    const rows = sources.flatMap((s) => links.filter((l) => l.from === s).sort((a, b) => b.value - a.value));
    const totals = Object.fromEntries(sources.map((s) => [s, links.filter((l) => l.from === s).reduce((a, b) => a + b.value, 0)]));
    return (
      <ul ref={ref} className={cn("grid gap-1.5 text-sm", className)} {...props}>
        {rows.map((l, i) => {
          const firstOfSource = rows.findIndex((x) => x.from === l.from) === i;
          return (
            <li key={l.from + l.to} data-link aria-label={`${l.from} to ${l.to}: ${formatValue(l.value)}`} className={cn("grid grid-cols-[7rem_1fr_7rem] items-center gap-3", groupBySource && firstOfSource && i > 0 && "mt-2")}>
              <span className="truncate text-right font-medium text-foreground">{!groupBySource || firstOfSource ? <>{l.from}{groupBySource ? <span className="block text-xs font-normal text-muted-foreground">{formatValue(totals[l.from])}</span> : null}</> : null}</span>
              <span className="relative h-6 rounded-sm" style={{ background: toneColor("muted-foreground", 0.08) }}>
                <span data-bar className="absolute inset-y-0 left-0 rounded-sm" style={{ width: `${(l.value / max) * 100}%`, background: toneColor(l.tone ?? "primary", 0.55) }} />
                <span className="absolute inset-y-0 left-2 flex items-center text-xs font-medium text-foreground">{formatValue(l.value)}</span>
              </span>
              <span className="truncate text-muted-foreground">{l.to}</span>
            </li>
          );
        })}
      </ul>
    );
  }
);
FlowRows.displayName = "FlowRows";
export { FlowRows };
