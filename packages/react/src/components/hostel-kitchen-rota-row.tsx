"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KitchenShift {
  id: string;
  /** Day text, for example Thu. */
  day: string;
  /** Task text, for example Wash up after dinner. */
  task: string;
  /** Whether the shift is yours. Only your shifts can be ticked. */
  mine?: boolean;
  /** Whether it is done at the start. */
  done?: boolean;
}

export interface HostelKitchenRotaRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shifts on the rota. */
  shifts: KitchenShift[];
  /** Called with the shift id and whether it is now done. */
  onDoneChange?: (id: string, done: boolean) => void;
}

/** A shared kitchen rota row. Each shift as day and task, your own shifts marked You and given a checkbox with Done or To do in words, other people's shifts shown as plain text. A line counts your shifts done. Shifts are props. */
const HostelKitchenRotaRow = React.forwardRef<HTMLDivElement, HostelKitchenRotaRowProps>(({ shifts, onDoneChange, className, ...props }, ref) => {
  const [done, setDone] = React.useState<Record<string, boolean>>(() => Object.fromEntries(shifts.map((s) => [s.id, !!s.done])));
  const mine = shifts.filter((s) => s.mine);
  const n = mine.filter((s) => done[s.id]).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p role="status" className="mb-1 text-sm font-semibold text-foreground">{mine.length === 0 ? "No shifts for you" : `${n} of ${mine.length} of your shifts done`}</p>
      <ul className="flex flex-col gap-1">
        {shifts.map((s) => {
          const on = !!done[s.id];
          const text = <span className="min-w-0 text-xs"><span className="block break-words font-semibold text-foreground">{s.day}, {s.task}</span><span className="text-muted-foreground">{s.mine ? (on ? "You, done" : "You, to do") : "Someone else"}</span></span>;
          return (
            <li key={s.id}>{s.mine ? (
              <button type="button" role="checkbox" aria-checked={on} onClick={() => { setDone((d) => ({ ...d, [s.id]: !on })); onDoneChange?.(s.id, !on); }} className="flex min-h-10 w-full items-center gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2", on ? "border-primary text-foreground" : "border-border")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>{text}
              </button>
            ) : <div className="flex min-h-10 items-center gap-2"><span aria-hidden className="h-5 w-5 shrink-0 rounded-md border-2 border-dashed border-border" />{text}</div>}</li>
          );
        })}
      </ul>
    </div>
  );
});
HostelKitchenRotaRow.displayName = "HostelKitchenRotaRow";

export { HostelKitchenRotaRow };
