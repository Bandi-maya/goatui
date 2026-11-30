"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SpinMachineState = "free" | "running" | "done" | "broken";

export interface SpinMachine {
  id: string;
  /** Machine as written, for example Washer 3. */
  label: string;
  /** Washer or dryer. */
  kind: "washer" | "dryer";
  /** Free, running, done or broken. */
  state: SpinMachineState;
  /** Minutes left while running. */
  minutesLeft?: number;
}

export interface SpinMachineRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Machines in the shop. */
  machines: SpinMachine[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const WORD: Record<SpinMachineState, string> = { free: "Free", running: "Running", done: "Done", broken: "Out of order" };
const LOOK: Record<SpinMachineState, string> = { free: "border-foreground bg-card", running: "border-foreground bg-foreground", done: "border-success bg-card", broken: "border-dashed border-border bg-card text-muted-foreground" };

/** A machines row. Each washer or dryer as a chip with a small shape (open for free, solid for running, tick frame for done, dashed for out of order) and the state in words with the minutes left while running. A line counts the free machines (3 of 6 machines free). States come from the shop as props. */
const SpinMachineRow = React.forwardRef<HTMLDivElement, SpinMachineRowProps>(({ machines, className, ...props }, ref) => {
  const free = machines.filter((m) => m.state === "free").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="grid grid-cols-2 gap-2">
        {machines.map((m) => (
          <li key={m.id} className={cn("rounded-md border-2 px-2 py-1 text-xs text-foreground", m.state === "broken" ? "border-dashed border-border text-muted-foreground" : m.state === "done" ? "border-success" : "border-border")}>
            <p className="flex items-center gap-1 text-sm font-semibold"><span aria-hidden className={cn("block h-3 w-3 shrink-0 rounded-full border-2", LOOK[m.state])} />{m.label}</p>
            <p className="font-semibold">{WORD[m.state]}{m.state === "running" && m.minutesLeft !== undefined ? `, ${m.minutesLeft} min left` : ""}</p>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{free} of {plural(machines.length, "machine")} free</p>
    </div>
  );
});
SpinMachineRow.displayName = "SpinMachineRow";

export { SpinMachineRow };
