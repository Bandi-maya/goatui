"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type KilnBisqueState = "waiting" | "loaded" | "firing" | "cooling" | "ready";

export interface KilnBisqueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Piece as written. */
  piece: string;
  /** Where the piece is in the bisque firing, set by the studio. */
  state: KilnBisqueState;
  /** Firing progress, 0 to 100, from the parent. Shown while firing. */
  percent?: number;
  /** When the piece will be ready, as written. Shown while cooling. */
  readyOn?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const STEPS: { id: KilnBisqueState; label: string }[] = [{ id: "waiting", label: "Waiting" }, { id: "loaded", label: "Loaded" }, { id: "firing", label: "Firing" }, { id: "cooling", label: "Cooling" }, { id: "ready", label: "Ready" }];

/** A bisque status row. The piece, five steps (Waiting, Loaded, Firing, Cooling, Ready) drawn as a strip with the current one marked and the steps before it solid, a frame from the plain and success tokens, and a line in words (Firing, 62 percent, Cooling, ready Fri 25 Oct, Ready for glaze). The studio sets the state, nothing is advised. */
const KilnBisqueRow = React.forwardRef<HTMLDivElement, KilnBisqueRowProps>(({ piece, state, percent, readyOn, className, ...props }, ref) => {
  const at = STEPS.findIndex((s) => s.id === state);
  const word = state === "firing" ? `Firing${percent === undefined ? "" : `, ${Math.round(percent)} percent`}` : state === "cooling" ? `Cooling${readyOn ? `, ready ${readyOn}` : ""}` : state === "ready" ? "Ready for glaze" : state === "loaded" ? "Loaded in the kiln" : "Waiting for a load";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[state === "ready" ? "success" : "plain"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{piece}</p>
      <ol aria-hidden className="mt-2 flex gap-1">{STEPS.map((s, i) => <li key={s.id} className={cn("flex-1 rounded-md border-2 px-1 py-1 text-center text-[10px] leading-tight", i < at ? "border-foreground bg-foreground text-background" : i === at ? "border-primary bg-card font-semibold text-foreground" : "border-dashed border-border bg-card text-muted-foreground")}>{s.label}</li>)}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{word}</p>
    </div>
  );
});
KilnBisqueRow.displayName = "KilnBisqueRow";

export { KilnBisqueRow };
