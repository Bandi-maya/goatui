"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";

export interface ReportReviewMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  reasons?: string[];
  /** Called with the chosen reason. */
  onReport?: (reason: string) => void;
}

/** A Report button that opens a menu of reasons. Pick one, press Send report, and the menu shows a short confirmation. Escape or a press outside closes it. */
const ReportReviewMenu = React.forwardRef<HTMLDivElement, ReportReviewMenuProps>(({ reasons = ["Spam", "Offensive", "Fake review", "Off topic"], onReport, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const [reason, setReason] = React.useState("");
  const [done, setDone] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const btn = React.useRef<HTMLButtonElement>(null);
  const id = React.useId();
  const close = React.useCallback(() => setOpen(false), []);
  useOutsidePress(root, open, close);
  return (
    <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative inline-block", className)} onKeyDown={(e) => { if (e.key === "Escape" && open) { close(); btn.current?.focus(); } }} {...props}>
      <button ref={btn} type="button" aria-expanded={open} aria-haspopup="dialog" aria-controls={id} disabled={done} onClick={() => setOpen(!open)} className="inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm text-muted-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3.500 14V2.500M3.500 3h8l-1.500 3 1.500 3h-8" /></svg>{done ? "Reported" : "Report"}
      </button>
      {open && (
        <div id={id} role="dialog" aria-label="Report this review" className="absolute left-0 top-full z-10 mt-1 w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card p-3 shadow-lg">
          <p className="m-0 mb-2 text-sm font-medium text-foreground">Why are you reporting this?</p>
          <div role="radiogroup" aria-label="Reason" className="flex flex-col gap-1">
            {reasons.map((r) => <button key={r} type="button" role="radio" aria-checked={reason === r} onClick={() => setReason(r)} className={cn("flex h-11 w-full items-center rounded-full px-4 text-left text-sm transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", reason === r ? "bg-primary text-primary-foreground" : "text-foreground [@media(hover:hover)]:hover:bg-muted")}>{r}</button>)}
          </div>
          <button type="button" disabled={!reason} onClick={() => { setDone(true); setOpen(false); onReport?.(reason); }} className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-full border border-border text-sm font-medium text-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50">Send report</button>
        </div>
      )}
      <span role="status" className="sr-only">{done ? "Report sent. Thank you." : ""}</span>
    </div>
  );
});
ReportReviewMenu.displayName = "ReportReviewMenu";
export { ReportReviewMenu };
