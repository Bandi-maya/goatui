"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ShowingState = "now-showing" | "coming-soon";

export interface ShowingStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Film title. */
  film: string;
  /** Status, set by the parent. */
  state: ShowingState;
  /** Date text, the last day while showing or the opening day when coming soon. */
  date?: string;
  /** Called when Book is pressed. Shows while now showing. */
  onBook?: () => void;
  /** Called when Remind me is pressed. Shows while coming soon. */
  onRemind?: () => void;
}

/** A now showing or coming soon row. Film, the state in words (Now showing, until Thu 2 Oct, Coming soon, opens Fri 10 Oct) with a frame from the primary and plain tokens, and a Book or Remind me button. The state and dates are props. */
const ShowingStatusRow = React.forwardRef<HTMLDivElement, ShowingStatusRowProps>(({ film, state, date, onBook, onRemind, className, ...props }, ref) => {
  const now = state === "now-showing";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", now ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{film}</p><p role="status" className="text-xs font-semibold text-foreground">{now ? "Now showing" : "Coming soon"}{date ? `, ${now ? "until" : "opens"} ${date}` : ""}</p></div>
      {now && onBook && <button type="button" onClick={onBook} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Book</button>}
      {!now && onRemind && <button type="button" onClick={onRemind} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Remind me</button>}
    </div>
  );
});
ShowingStatusRow.displayName = "ShowingStatusRow";

export { ShowingStatusRow };
