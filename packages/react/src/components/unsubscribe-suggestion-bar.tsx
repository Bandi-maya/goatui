"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface UnsubscribeSuggestionBarProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  sender: string;
  /** Messages received. */
  count: number;
  /** Period text, for example "this month". */
  period?: string;
  /** Share you opened, 0 to 100. */
  openRate?: number;
  onUnsubscribe?: () => void;
  onKeep?: () => void;
}

/** Suggestion bar to drop a noisy sender. Shows the numbers behind the suggestion. */
export const UnsubscribeSuggestionBar = React.forwardRef<HTMLDivElement, UnsubscribeSuggestionBarProps>(({ sender, count, period = "this month", openRate, onUnsubscribe, onKeep, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border grid w-full max-w-lg gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-sm font-semibold text-foreground">{label ?? `Too many emails from ${sender}?`}</p>
    <p className="m-0 text-xs tabular-nums text-muted-foreground">{count} messages {period}{openRate !== undefined && `, you opened ${openRate}%`}</p>
    {(onUnsubscribe || onKeep) && <div className="flex gap-2">{onUnsubscribe && <button type="button" onClick={onUnsubscribe} className="box-border h-8 shrink-0 appearance-none rounded-lg border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Unsubscribe</button>}{onKeep && <button type="button" onClick={onKeep} className="box-border h-8 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Keep</button>}</div>}
  </div>
));
UnsubscribeSuggestionBar.displayName = "UnsubscribeSuggestionBar";
