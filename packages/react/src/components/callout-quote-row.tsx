"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CalloutQuoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Callout fee. */
  calloutFee: number;
  /** Labour cost. */
  labour: number;
  /** Parts cost. */
  parts?: number;
  /** Currency symbol. */
  currency?: string;
  /** Controlled accepted state. */
  accepted?: boolean;
  /** Initial accepted state when uncontrolled. */
  defaultAccepted?: boolean;
  /** Called when the accepted state changes. */
  onAcceptedChange?: (accepted: boolean) => void;
}

/** A quote and callout fee row. The callout fee, labour and parts as lines, the total in words, and an Accept quote toggle that shows Quote accepted with a mark. Controlled or uncontrolled. Display only, nothing is charged. */
const CalloutQuoteRow = React.forwardRef<HTMLDivElement, CalloutQuoteRowProps>(({ calloutFee, labour, parts = 0, currency = "", accepted, defaultAccepted = false, onAcceptedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultAccepted);
  const on = accepted ?? inner;
  const flip = () => { const n = !on; if (accepted === undefined) setInner(n); onAcceptedChange?.(n); };
  const m = (n: number) => `${currency}${n.toFixed(2)}`;
  const lines: [string, number][] = [["Callout fee", calloutFee], ["Labour", labour]];
  if (parts > 0) lines.push(["Parts", parts]);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", on ? "border-success" : "border-border", className)} {...props}>
      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5 text-xs">{lines.map(([k, v]) => <React.Fragment key={k}><dt className="text-muted-foreground">{k}</dt><dd className="text-right text-foreground">{m(v)}</dd></React.Fragment>)}</dl>
      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 border-t-2 border-border pt-1.5">
        <p className="text-sm font-semibold text-foreground">Total {m(calloutFee + labour + parts)}</p>
        <button type="button" aria-pressed={on} onClick={flip} className="inline-flex items-center gap-1 min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Quote accepted" : "Accept quote"}</button>
      </div>
    </div>
  );
});
CalloutQuoteRow.displayName = "CalloutQuoteRow";

export { CalloutQuoteRow };
