"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeCloseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Closing time as written, for example 22:00. */
  closesAt: string;
  /** Last bucket time as written. */
  lastBucket?: string;
  /** Minutes until closing, from the parent. */
  minutesToClose: number;
  /** Alert lead times in minutes, for example 10, 15 and 30. */
  leads: number[];
  /** Controlled alert state. */
  alertOn?: boolean;
  /** Initial alert state when uncontrolled. */
  defaultAlertOn?: boolean;
  /** Called with the alert state when it changes. */
  onAlertOnChange?: (on: boolean) => void;
  /** Controlled lead time in minutes. */
  lead?: number;
  /** Initial lead time in minutes when uncontrolled. */
  defaultLead?: number;
  /** Called with the lead time when it changes. */
  onLeadChange?: (minutes: number) => void;
}

const useRadio = (ids: string[], selected: string | undefined, defaultSelected: string | undefined, on?: (id: string) => void) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); on?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const id = ids[(i + step + ids.length) % ids.length];
    pick(id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${id}"]`) as HTMLElement | null)?.focus();
  };
  return { cur, pick, onKey };
};
const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A closing alert row. The closing time and last bucket time, the time to closing in words (Closes in 2 h 10 min, Closing soon, 20 min, Closed) with a frame from the plain, warning and destructive tokens, an alert switch, and a choice of lead times that applies while the alert is on. A line writes the alert (Alert 15 min before closing, Alert is off). The parent keeps the clock. */
const RangeCloseRow = React.forwardRef<HTMLDivElement, RangeCloseRowProps>(({ closesAt, lastBucket, minutesToClose, leads, alertOn, defaultAlertOn = false, onAlertOnChange, lead, defaultLead, onLeadChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(alertOn, defaultAlertOn, onAlertOnChange);
  const L = useRadio(leads.map(String), lead === undefined ? undefined : String(lead), defaultLead === undefined ? String(leads[0]) : String(defaultLead), (id) => onLeadChange?.(Number(id)));
  const tone = minutesToClose <= 0 ? "destructive" : minutesToClose <= 30 ? "warning" : "plain";
  const h = Math.floor(minutesToClose / 60); const m = minutesToClose % 60;
  const word = minutesToClose <= 0 ? "Closed" : minutesToClose <= 30 ? `Closing soon, ${minutesToClose} min` : `Closes in ${h > 0 ? `${h} h ` : ""}${m} min`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[tone], className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">Closes {closesAt}</p>{lastBucket && <p className="text-xs text-muted-foreground">Last bucket {lastBucket}</p>}</div>
      <p className="text-xs font-semibold text-foreground">{word}</p>
      <div className="mt-2 flex items-center justify-between gap-2"><span className="text-sm text-foreground">Closing alert</span><button type="button" role="switch" aria-checked={on} aria-label="Closing alert" onClick={flip} className={cn("inline-flex min-h-10 shrink-0 items-center gap-1 rounded-md border-2 px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "On" : "Off"}</button></div>
      <div role="radiogroup" aria-label="Alert lead time" className="mt-2 flex flex-wrap gap-2">
        {leads.map((x, i) => { const k = String(x); const sel = on && k === L.cur; return (
          <button key={k} type="button" role="radio" aria-checked={sel} disabled={!on} data-id={k} tabIndex={sel || (!L.cur && i === 0) ? 0 : -1} onClick={() => L.pick(k)} onKeyDown={(e) => L.onKey(e, i)} className={cn("inline-flex min-h-10 items-center gap-1 rounded-md border-2 px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", sel ? "border-primary" : "border-border")}>{sel && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{x} min</button>); })}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{on ? `Alert ${L.cur} min before closing` : "Alert is off"}</p>
    </div>
  );
});
RangeCloseRow.displayName = "RangeCloseRow";

export { RangeCloseRow };
