"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ExchangeWindowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Film and showtime text. */
  showing: string;
  /** Minutes left in the window, negative when closed. Supplied by the parent. */
  minutesLeft: number;
  /** Minutes left at or under which it warns. Defaults to 30. */
  warnAt?: number;
  /** Called when Exchange is pressed. Shows while open. */
  onExchange?: () => void;
  /** Called when Refund is pressed. Shows while open. */
  onRefund?: () => void;
}

const span = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

/** A refund and exchange window row. The showing, the state in words (Open, 1 h 35 min left, Closing soon, 20 min left, Window closed) with a frame from the success, warning and destructive tokens, and Exchange and Refund buttons while open. The minutes are a prop, no clock is read. */
const ExchangeWindowRow = React.forwardRef<HTMLDivElement, ExchangeWindowRowProps>(({ showing, minutesLeft, warnAt = 30, onExchange, onRefund, className, ...props }, ref) => {
  const closed = minutesLeft < 0;
  const warn = !closed && minutesLeft <= warnAt;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", closed ? "border-destructive" : warn ? "border-warning" : "border-success", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{showing}</p>
      <p role="status" className="text-xs font-semibold text-foreground">{closed ? "Window closed" : warn ? `Closing soon, ${span(minutesLeft)} left` : `Open, ${span(minutesLeft)} left`}</p>
      {!closed && (onExchange || onRefund) && <div className="mt-1.5 flex flex-wrap gap-2">{onExchange && <button type="button" onClick={onExchange} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Exchange</button>}{onRefund && <button type="button" onClick={onRefund} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Refund</button>}</div>}
    </div>
  );
});
ExchangeWindowRow.displayName = "ExchangeWindowRow";

export { ExchangeWindowRow };
