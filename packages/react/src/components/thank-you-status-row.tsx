"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ThankYouStage = "todo" | "written" | "sent";

export interface ThankYouStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Who the card is for. */
  guest: string;
  /** What they gave. */
  gift: string;
  stage?: ThankYouStage;
  defaultStage?: ThankYouStage;
  onStageChange?: (stage: ThankYouStage) => void;
}

const NEXT: Record<ThankYouStage, { to: ThankYouStage; label: string } | null> = { todo: { to: "written", label: "Mark written" }, written: { to: "sent", label: "Mark sent" }, sent: null };
const W: Record<ThankYouStage, string> = { todo: "Not written", written: "Written, not sent", sent: "Sent" };

/** A thank you card status row. The guest and gift, three steps (Not written, Written not sent, Sent) shown as filled segments and in words, and one button that moves to the next step. Sent rows have no button. */
const ThankYouStatusRow = React.forwardRef<HTMLDivElement, ThankYouStatusRowProps>(({ guest, gift, stage, defaultStage = "todo", onStageChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultStage);
  const s = stage ?? inner;
  const n = NEXT[s];
  const go = () => { if (!n) return; if (stage === undefined) setInner(n.to); onStageChange?.(n.to); };
  const step = s === "todo" ? 0 : s === "written" ? 2 : 3;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border bg-card p-3", s === "sent" ? "border-dashed border-foreground" : "border-border", className)} {...props}>
      <div className="min-w-[9rem] flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{guest}</p>
        <p className="text-xs text-muted-foreground">{gift}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <span aria-hidden className="flex gap-1">{[1, 2, 3].map((i) => <span key={i} className={cn("h-2 w-5 rounded-sm border", i <= step ? "border-foreground bg-foreground" : "border-dashed border-border")} />)}</span>
          <span role="status" className="text-xs font-semibold text-foreground">{W[s]}</span>
        </div>
      </div>
      {n && <button type="button" onClick={go} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{n.label}</button>}
    </div>
  );
});
ThankYouStatusRow.displayName = "ThankYouStatusRow";

export { ThankYouStatusRow };
