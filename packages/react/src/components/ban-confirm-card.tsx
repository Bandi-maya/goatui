"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BanDetails { reason: string; days: number | null }
export interface BanConfirmCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSubmit"> {
  username: string;
  reasons: readonly string[];
  /** Offered lengths in days. null means permanent. */
  lengths?: readonly (number | null)[];
  onConfirm?: (details: BanDetails) => void;
  onCancel?: () => void;
}

const lenWord = (d: number | null) => (d === null ? "Permanent" : d === 1 ? "1 day" : `${d} days`);

/** A confirm card for banning a user. Choose a reason and a length, then type the username to unlock the button. The summary sentence states exactly what will happen. */
const BanConfirmCard = React.forwardRef<HTMLDivElement, BanConfirmCardProps>(({ username, reasons, lengths = [1, 7, 30, null], onConfirm, onCancel, className, ...props }, ref) => {
  const [reason, setReason] = React.useState(reasons[0] ?? ""), [days, setDays] = React.useState<number | null>(lengths[0] ?? null), [typed, setTyped] = React.useState("");
  const id = React.useId(), ok = typed === username && !!reason;
  return (
    <div ref={ref} role="group" aria-label={`Ban ${username}`} className={cn("w-full max-w-md rounded-md border-2 border-foreground bg-card p-4", className)} {...props}>
      <h3 className="text-base font-semibold text-foreground">Ban {username}?</h3>
      <label htmlFor={`${id}-r`} className="mt-3 block text-xs font-medium text-muted-foreground">Reason</label>
      <select id={`${id}-r`} value={reason} onChange={(e) => setReason(e.target.value)} className={cn("mt-1 h-11 w-full rounded-md border border-border bg-background px-2 text-sm text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{reasons.map((r) => <option key={r}>{r}</option>)}</select>
      <div role="radiogroup" aria-label="Ban length" className="mt-3 flex flex-wrap gap-2">
        {lengths.map((l) => <button key={String(l)} type="button" role="radio" aria-checked={days === l} onClick={() => setDays(l)} className={cn("min-h-10 rounded-md border-2 px-3 text-sm", days === l ? "border-foreground bg-foreground text-background" : "border-border text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{lenWord(l)}</button>)}
      </div>
      <p className="mt-3 text-sm text-foreground">{username} will be blocked from signing in. {days === null ? "This does not expire." : `The ban ends after ${lenWord(days)}.`}</p>
      <label htmlFor={`${id}-t`} className="mt-3 block text-xs font-medium text-muted-foreground">Type {username} to confirm</label>
      <input id={`${id}-t`} value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" className={cn("mt-1 h-11 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")} />
      <div className="mt-4 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className={cn("min-h-11 rounded-md border border-border px-4 text-sm font-medium text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Cancel</button>
        <button type="button" disabled={!ok} onClick={() => onConfirm?.({ reason, days })} className={cn("min-h-11 rounded-md bg-foreground px-4 text-sm font-semibold text-background active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Ban user</button>
      </div>
    </div>
  );
});
BanConfirmCard.displayName = "BanConfirmCard";

export { BanConfirmCard };
