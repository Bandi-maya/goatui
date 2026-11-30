"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FerryNoticeLevel = "info" | "delay" | "cancelled";

export interface FerryNoticeChoice {
  id: string;
  label: string;
}

export interface FerryNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Notice level, set by the operator. */
  level: FerryNoticeLevel;
  /** Notice headline, for example Sailing delayed by weather. */
  headline: string;
  /** Notice text from the operator. */
  message?: string;
  /** Choices the operator offers. */
  choices?: FerryNoticeChoice[];
  /** Controlled chosen id. */
  chosen?: string;
  /** Initial chosen id when uncontrolled. */
  defaultChosen?: string;
  /** Called with the choice id. */
  onChosenChange?: (id: string) => void;
}

const LW: Record<FerryNoticeLevel, string> = { info: "Notice", delay: "Delay", cancelled: "Cancelled" };
const LB: Record<FerryNoticeLevel, string> = { info: "border-border", delay: "border-warning", cancelled: "border-destructive" };

/** A weather disruption notice row. A frame in the plain, warning or destructive token, the level in words (Notice, Delay, Cancelled), the operator's headline and text, and the choices the operator offers as buttons with the chosen one marked. The notice is a prop, nothing is forecast. */
const FerryNoticeRow = React.forwardRef<HTMLDivElement, FerryNoticeRowProps>(({ level, headline, message, choices = [], chosen, defaultChosen, onChosenChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string | undefined>(defaultChosen);
  const cur = chosen ?? inner;
  const pick = (id: string) => { if (chosen === undefined) setInner(id); onChosenChange?.(id); };
  const ch = choices.find((c) => c.id === cur);
  return (
    <div ref={ref} role="group" aria-label="Notice" className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", LB[level], className)} {...props}>
      <p className="text-xs font-semibold uppercase text-foreground">{LW[level]}</p>
      <p className="break-words text-sm font-semibold text-foreground">{headline}</p>
      {message && <p className="break-words text-xs text-muted-foreground">{message}</p>}
      {choices.length > 0 && <div className="mt-2 flex flex-wrap gap-2">{choices.map((c) => <button key={c.id} type="button" aria-pressed={c.id === cur} onClick={() => pick(c.id)} className={cn("min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", c.id === cur && "bg-muted")}>{c.id === cur && ""}{c.label}</button>)}</div>}
      {choices.length > 0 && <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `You chose: ${ch.label}` : "No choice made"}</p>}
    </div>
  );
});
FerryNoticeRow.displayName = "FerryNoticeRow";

export { FerryNoticeRow };
