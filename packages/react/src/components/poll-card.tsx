"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { formatCount } from "./social-utils";

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface PollCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  question: string;
  options: readonly PollOption[];
  /** Id of the option the user voted for. Results show once this is set or the poll is closed. */
  value?: string | null;
  defaultValue?: string | null;
  onVote?: (id: string) => void;
  /** Closed polls show results and cannot be voted on. */
  closed?: boolean;
  footer?: React.ReactNode;
}

/** Poll. Before voting the options are radios; after voting each shows its share as a bar and percent. */
const PollCard = React.forwardRef<HTMLElement, PollCardProps>(({ question, options, value, defaultValue = null, onVote, closed = false, footer, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string | null>(defaultValue);
  const voted = value === undefined ? inner : value;
  const showResults = closed || voted !== null;
  const total = options.reduce((s, o) => s + o.votes, 0);
  const pct = (v: number) => (total === 0 ? 0 : Math.round((v / total) * 100));
  const lead = Math.max(...options.map((o) => o.votes));
  const id = React.useId();
  return (
    <section ref={ref} aria-labelledby={`${id}-q`} className={cn("rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <h3 id={`${id}-q`} className="text-sm font-semibold">{question}</h3>
      {showResults ? (
        <ul className="mt-3 space-y-2" aria-live="polite">
          {options.map((o) => (
            <li key={o.id} data-option={o.id} className="relative overflow-hidden rounded-lg border border-border">
              <span aria-hidden className={cn("absolute inset-y-0 left-0", o.votes === lead && total > 0 ? "bg-primary/25" : "bg-muted")} style={{ width: `${pct(o.votes)}%` }} />
              <div className="relative flex min-h-10 items-center justify-between gap-3 px-3 text-sm">
                <span className="flex items-center gap-1.5">
                  {voted === o.id && <span aria-label="Your vote" className="text-primary">✓</span>}
                  {o.label}
                </span>
                <span className="tabular-nums text-xs text-muted-foreground">{pct(o.votes)}%</span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div role="radiogroup" aria-labelledby={`${id}-q`} className="mt-3 space-y-2">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={false}
              onClick={() => {
                if (value === undefined) setInner(o.id);
                onVote?.(o.id);
              }}
              className="flex min-h-10 w-full cursor-pointer items-center rounded-lg border border-border px-3 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
      <p className="mt-3 text-xs text-muted-foreground">
        {formatCount(total)} vote{total === 1 ? "" : "s"}
        {closed && " · Final results"}
        {footer && <span> · {footer}</span>}
      </p>
    </section>
  );
});
PollCard.displayName = "PollCard";

export { PollCard };
