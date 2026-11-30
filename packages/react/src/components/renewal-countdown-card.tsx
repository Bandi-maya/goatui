import * as React from "react";
import { cn } from "../lib/utils";
import { daysBetween, formatDay, ring } from "./crm-bits";

export interface RenewalCountdownCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  account: string;
  /** Renewal date, YYYY-MM-DD. */
  renewsOn: string;
  /** Start of the current term, YYYY-MM-DD. Draws the term progress bar. */
  termStart?: string;
  /** Contract value, already formatted. */
  amount?: string;
  /** Pass a fixed date for tests or server rendering. Defaults to now. */
  today?: Date | string;
  onStartRenewal?: () => void;
}

/** A card that counts down to a renewal. It turns amber inside 30 days and red once the date has passed, and shows how far through the term the account is. */
const RenewalCountdownCard = React.forwardRef<HTMLElement, RenewalCountdownCardProps>(({ account, renewsOn, termStart, amount, today, onStartRenewal, className, ...props }, ref) => {
  const now = today ?? new Date();
  const left = daysBetween(now, renewsOn);
  const tone = left < 0 ? "red" : left <= 30 ? "amber" : "ok";
  const pct = termStart ? Math.max(0, Math.min(100, (daysBetween(termStart, now) / Math.max(1, daysBetween(termStart, renewsOn))) * 100)) : null;
  const text = left < 0 ? Math.abs(left) + (Math.abs(left) === 1 ? " day overdue" : " days overdue") : left === 0 ? "Renews today" : left + (left === 1 ? " day left" : " days left");
  return (
    <section ref={ref} aria-label={account + " renewal"} className={cn("w-[20rem] max-w-full rounded-3xl border bg-card p-5 text-card-foreground", tone === "red" ? "border-red-500/50" : tone === "amber" ? "border-amber-500/50" : "border-border", className)} {...props}>
      <p className="m-0 truncate text-sm font-medium text-muted-foreground">{account}</p>
      <p className={cn("m-0 mt-1 text-3xl font-semibold tabular-nums", tone === "red" ? "text-red-600 dark:text-red-400" : tone === "amber" ? "text-amber-600 dark:text-amber-400" : "text-foreground")}>{text}</p>
      <p className="m-0 mt-1 text-sm text-muted-foreground">Renews <time dateTime={renewsOn}>{formatDay(renewsOn)}</time>{amount && <> · {amount}</>}</p>
      {pct !== null && <div role="progressbar" aria-label="Term elapsed" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", tone === "red" ? "bg-red-500" : tone === "amber" ? "bg-amber-500" : "bg-emerald-500")} style={{ width: pct + "%" }} /></div>}
      {onStartRenewal && <button type="button" onClick={onStartRenewal} className={cn("mt-4 inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97]", ring)}>Start renewal</button>}
    </section>
  );
});
RenewalCountdownCard.displayName = "RenewalCountdownCard";
export { RenewalCountdownCard };
