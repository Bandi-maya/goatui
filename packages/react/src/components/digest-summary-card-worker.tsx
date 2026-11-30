import * as React from "react";
import { cn } from "../lib/utils";

export interface DigestStatWorker {
  label: string;
  value: string;
  /** Change text such as "+12%". */
  delta?: string;
  /** Whether the change is good, bad or neutral. Shown as an arrow and text, not colour alone. */
  direction?: "up" | "down" | "flat";
}
export interface DigestHighlightWorker {
  id: string;
  text: string;
}
export interface DigestSummaryCardPropsWorker extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  /** For example "Week of Nov 23". */
  period?: string;
  stats: DigestStatWorker[];
  highlights?: DigestHighlightWorker[];
  onOpen?: () => void;
  openLabel?: string;
}

const ARROW = { up: "▲", down: "▼", flat: "–" } as const;

/** Summary card for a daily or weekly digest: a few stats with change, then short highlights and an open button. */
const DigestSummaryCardWorker = React.forwardRef<HTMLElement, DigestSummaryCardPropsWorker>(
  ({ title, period, stats, highlights, onOpen, openLabel = "Open full digest", className, ...props }, ref) => (
    <article ref={ref} className={cn("grid gap-3 rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <header>
        <h3 className="text-sm font-semibold">{title}</h3>
        {period ? <p className="text-xs text-muted-foreground">{period}</p> : null}
      </header>
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(5.5rem,1fr))] gap-3">
        {stats.map((s) => (
          <div key={s.label} className="grid gap-0.5">
            <dd className="text-xl font-semibold tabular-nums">{s.value}</dd>
            <dt className="text-xs text-muted-foreground">{s.label}</dt>
            {s.delta ? <dd className="text-xs text-muted-foreground"><span aria-hidden>{ARROW[s.direction ?? "flat"]} </span>{s.delta}</dd> : null}
          </div>
        ))}
      </dl>
      {highlights?.length ? <ul className="grid gap-1.5 border-t border-border pt-3 text-sm">{highlights.map((h) => <li key={h.id} className="flex gap-2"><span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground" />{h.text}</li>)}</ul> : null}
      {onOpen ? <button type="button" onClick={onOpen} className="w-fit rounded-md text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{openLabel}</button> : null}
    </article>
  )
);
DigestSummaryCardWorker.displayName = "DigestSummaryCardWorker";
export { DigestSummaryCardWorker };
