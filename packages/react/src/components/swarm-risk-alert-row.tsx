"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SwarmRisk = "low" | "medium" | "high";

export interface SwarmRiskAlertRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Hive name or number. */
  hive: string;
  /** Risk level. */
  risk: SwarmRisk;
  /** Reasons, for example Queen cells seen. */
  reasons: string[];
  /** Called when Add space is pressed, shown for medium and high risk. */
  onAddSpace?: () => void;
}

const R: Record<SwarmRisk, { word: string; cls: string }> = {
  low: { word: "Low swarm risk", cls: "border-success" },
  medium: { word: "Medium swarm risk", cls: "border-warning" },
  high: { word: "High swarm risk, act this week", cls: "border-destructive" },
};

/** A swarm risk alert row. Hive, the risk in words (Low, Medium, High swarm risk) with a frame from the success, warning and destructive tokens, the reasons as a list, and an Add space button for medium and high risk. High risk is announced as an alert. */
const SwarmRiskAlertRow = React.forwardRef<HTMLDivElement, SwarmRiskAlertRowProps>(({ hive, risk, reasons, onAddSpace, className, ...props }, ref) => (
  <div ref={ref} role={risk === "high" ? "alert" : "group"} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", R[risk].cls, className)} {...props}>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="min-w-0"><p className="break-words text-sm font-semibold text-foreground">{hive}</p><p className="text-xs font-semibold text-foreground">{R[risk].word}</p></div>
      {risk !== "low" && <button type="button" onClick={onAddSpace} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Add space</button>}
    </div>
    {reasons.length > 0 && <ul className="mt-1.5 list-disc pl-4 text-xs text-foreground">{reasons.map((r) => <li key={r}>{r}</li>)}</ul>}
  </div>
));
SwarmRiskAlertRow.displayName = "SwarmRiskAlertRow";

export { SwarmRiskAlertRow };
