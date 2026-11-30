import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronRight, initials, ring } from "./crm-bits";

export interface OwnerHandoffCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  account: string;
  from: string;
  to: string;
  /** Display date of the handoff. */
  date?: string;
  /** What the new owner needs to know. */
  note?: string;
  status?: "pending" | "accepted";
  onAccept?: () => void;
  onDecline?: () => void;
}

/** A card for moving an account to a new owner: who it came from, who it goes to, the handover note, and Accept or Decline while it is pending. */
const OwnerHandoffCard = React.forwardRef<HTMLElement, OwnerHandoffCardProps>(({ account, from, to, date, note, status = "pending", onAccept, onDecline, className, ...props }, ref) => (
  <section ref={ref} aria-label={account + " handoff"} className={cn("w-[24rem] max-w-full rounded-3xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
    <div className="flex items-center justify-between gap-3"><p className="m-0 min-w-0 truncate text-sm font-semibold">{account}</p><span className={cn("shrink-0 rounded-full px-3 py-1 text-xs font-medium", status === "accepted" ? "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300" : "bg-amber-500/15 text-amber-800 dark:text-amber-300")}>{status === "accepted" ? "Accepted" : "Waiting"}</span></div>
    <div className="mt-4 flex items-center gap-2">
      <div className="flex min-w-0 flex-1 items-center gap-2"><span aria-hidden className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">{initials(from)}</span><span className="min-w-0"><span className="block text-xs text-muted-foreground">From</span><span className="block break-words text-sm font-medium">{from}</span></span></div>
      <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
      <div className="flex min-w-0 flex-1 items-center gap-2"><span aria-hidden className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{initials(to)}</span><span className="min-w-0"><span className="block text-xs text-muted-foreground">To</span><span className="block break-words text-sm font-medium">{to}</span></span></div>
    </div>
    {note && <p className="m-0 mt-4 rounded-2xl bg-muted px-4 py-3 text-sm leading-relaxed text-foreground">{note}</p>}
    {date && <p className="m-0 mt-3 text-xs text-muted-foreground">Handover on {date}</p>}
    {status === "pending" && (onAccept || onDecline) && (
      <div className="mt-4 flex flex-wrap gap-2">
        {onAccept && <button type="button" onClick={onAccept} className={cn("inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97]", ring)}>Accept</button>}
        {onDecline && <button type="button" onClick={onDecline} className={cn("inline-flex h-11 items-center rounded-full border border-border px-5 text-sm font-medium transition-transform duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted", ring)}>Decline</button>}
      </div>
    )}
  </section>
));
OwnerHandoffCard.displayName = "OwnerHandoffCard";
export { OwnerHandoffCard };
