import * as React from "react";
import { cn } from "../lib/utils";

export interface PrefDeleteAccountCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Exact text the person must type. Case-sensitive. */
  confirmText: string;
  onDelete: () => void;
  title?: string;
  description?: string;
  deleting?: boolean;
}

/** Danger zone. Delete stays disabled until the typed text matches exactly. The button says what it does, not just "Confirm". */
const PrefDeleteAccountCard = React.forwardRef<HTMLElement, PrefDeleteAccountCardProps>(({ confirmText, onDelete, title = "Delete account", description = "This removes your account and data for good. It cannot be undone.", deleting = false, className, ...props }, ref) => {
  const uid = React.useId();
  const [typed, setTyped] = React.useState("");
  const ok = typed === confirmText;
  return (
    <section ref={ref} aria-labelledby={`${uid}-t`} className={cn("grid max-w-md gap-3 rounded-xl border border-destructive/50 bg-card p-4 text-card-foreground", className)} {...props}>
      <h3 id={`${uid}-t`} className="text-sm font-semibold text-destructive">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
      <form className="grid gap-2" onSubmit={(e) => { e.preventDefault(); if (ok && !deleting) onDelete(); }}>
        <label htmlFor={`${uid}-i`} className="text-sm">Type <strong className="font-mono">{confirmText}</strong> to confirm.</label>
        <input id={`${uid}-i`} autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} className="min-h-9 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <div><button type="submit" disabled={!ok || deleting} className="min-h-9 cursor-pointer rounded-lg bg-destructive px-4 text-sm font-medium text-destructive-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">{deleting ? "Deleting..." : "Delete my account"}</button></div>
      </form>
    </section>
  );
});
PrefDeleteAccountCard.displayName = "PrefDeleteAccountCard";
export { PrefDeleteAccountCard };
