"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenfixIndicator {
  id: string;
  /** Place as written, for example Charge port. */
  name: string;
  /** True when the liquid indicator has changed. */
  tripped: boolean;
}

export interface ScreenfixLiquidRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Liquid indicators checked on the handset. */
  indicators: ScreenfixIndicator[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A liquid indicators row. Each place with Clear or Tripped in words, a tick for clear and a cross for tripped, and a line counting them (1 of 3 indicators tripped, or No indicators tripped). The frame turns to the warning token when one is tripped. Findings are props from the bench, nothing is advised. */
const ScreenfixLiquidRow = React.forwardRef<HTMLDivElement, ScreenfixLiquidRowProps>(({ indicators, className, ...props }, ref) => {
  const n = indicators.filter((i) => i.tripped).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[n > 0 ? "warning" : "plain"], className)} {...props}>
      <ul className="flex flex-col gap-1">
        {indicators.map((i) => <li key={i.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", i.tripped ? "border-dashed border-border" : "border-border")}><span className="text-sm font-semibold">{i.name}</span><span className="inline-flex items-center gap-1 font-semibold">{i.tripped ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{i.tripped ? "Tripped" : "Clear"}</span></li>)}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === 0 ? "No indicators tripped" : `${n} of ${plural(indicators.length, "indicator")} tripped`}</p>
    </div>
  );
});
ScreenfixLiquidRow.displayName = "ScreenfixLiquidRow";

export { ScreenfixLiquidRow };
