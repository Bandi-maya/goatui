"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type MolarTrayStage = "used" | "washing" | "sealed" | "ready";

export interface MolarTray {
  id: string;
  /** Tray as written, for example Exam tray 4. */
  name: string;
  /** Stage in the clinic's cycle. */
  stage: MolarTrayStage;
}

export interface MolarTrayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Trays in the clinic's cycle. */
  trays: MolarTray[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const ORDER: MolarTrayStage[] = ["used", "washing", "sealed", "ready"];
const WORD: Record<MolarTrayStage, string> = { used: "Used", washing: "Washing", sealed: "Sealed", ready: "Ready" };

/** An instrument trays row. Each tray with four steps in order (Used, Washing, Sealed, Ready), the reached steps solid and the rest open, and the current step in words. A line counts the trays that are ready (1 of 3 trays ready). Stages come from the clinic's log as props, nothing is checked or advised. */
const MolarTrayRow = React.forwardRef<HTMLDivElement, MolarTrayRowProps>(({ trays, className, ...props }, ref) => {
  const n = trays.filter((t) => t.stage === "ready").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {trays.map((t) => { const at = ORDER.indexOf(t.stage); return (
          <li key={t.id} className="rounded-md border-2 border-border px-2 py-1">
            <div className="flex items-center justify-between gap-2 text-xs text-foreground"><span className="text-sm font-semibold">{t.name}</span><span className="inline-flex items-center gap-1 font-semibold">{t.stage === "ready" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{WORD[t.stage]}</span></div>
            <div aria-hidden className="mt-1 flex gap-1">{ORDER.map((o, i) => <span key={o} className={cn("block h-2 flex-1 rounded-md border-2 border-foreground", i <= at ? "bg-foreground" : "bg-card")} />)}</div>
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {plural(trays.length, "tray")} ready</p>
    </div>
  );
});
MolarTrayRow.displayName = "MolarTrayRow";

export { MolarTrayRow };
