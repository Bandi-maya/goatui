"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkSharpenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sharpening tickets in order. */
  tickets: IcerinkTicket[];
}

export interface IcerinkTicket {
  id: string;
  /** Name as written. */
  label: string;
  /** State of the ticket. */
  state: "waiting" | "cutting" | "ready";
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A blade sharpening queue row. One line for each ticket with a number chip, the name and the state as a word with a mark, and a line in words (Sharpen 3 tickets, 1 ready, 1 cutting, 1 waiting). States are props from the desk, nothing is advised. */
const IcerinkSharpenRow = React.forwardRef<HTMLDivElement, IcerinkSharpenRowProps>(({ tickets, className, ...props }, ref) => {
  const c = (k: IcerinkTicket["state"]) => tickets.filter((t) => t.state === k).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol className="flex flex-col gap-1">{tickets.map((t, i) => (<li key={t.id} className={cn("flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", t.state === "waiting" ? "border-dashed border-border" : "border-foreground")}><span className="rounded-md bg-foreground px-1.5 text-xs font-bold tabular-nums text-card">{i + 1}</span><span className="flex-1">{t.label}</span><span className="inline-flex items-center gap-1">{t.state === "ready" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : t.state === "waiting" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg> : null}{t.state}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sharpen ${plural(tickets.length, "ticket")}, ${c("ready")} ready, ${c("cutting")} cutting, ${c("waiting")} waiting`}</p>
    </div>
  );
});
IcerinkSharpenRow.displayName = "IcerinkSharpenRow";

export { IcerinkSharpenRow };
