"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampPackRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dogs in the play group. */
  dogs: number;
  /** Handlers with the group. */
  handlers: number;
  /** Most dogs one handler may have. */
  perHandler: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A play group ratio row. One mark per dog, a dashed mark for each dog past the ratio, and a line in words (12 dogs, 2 handlers, 6 per handler, within the 8 limit, or 18 dogs, 2 handlers, 9 per handler, over the 8 limit). The frame turns to the warning token when over. Counts and the limit are props from the desk, nothing is advised. */
const DaycampPackRow = React.forwardRef<HTMLDivElement, DaycampPackRowProps>(({ dogs, handlers, perHandler, className, ...props }, ref) => {
  const per = handlers > 0 ? Math.round((dogs / handlers) * 10) / 10 : dogs;
  const over = handlers <= 0 ? dogs > 0 : dogs > handlers * perHandler;
  const cap = handlers * perHandler;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: dogs }, (_, i) => (<span key={i} className={cn("h-4 w-4 rounded-md border-2 border-foreground", i >= cap ? "border-dashed bg-card" : "bg-foreground")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`${plural(dogs, "dog")}, ${plural(handlers, "handler")}, ${per} per handler, ${over ? "over" : "within"} the ${perHandler} limit`}</p>
    </div>
  );
});
DaycampPackRow.displayName = "DaycampPackRow";

export { DaycampPackRow };
