import * as React from "react";
import { cn } from "../lib/utils";

export interface MilestoneCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  description?: string;
  /** Big number or short text, e.g. "100". */
  stat?: string;
  icon?: React.ReactNode;
  onShare?: () => void;
  onDismiss?: () => void;
  shareLabel?: string;
}

/** Milestone celebration card. Calm on purpose: a soft ring, no confetti, nothing that moves for reduced-motion users. Announced politely once. */
const MilestoneCard = React.forwardRef<HTMLElement, MilestoneCardProps>(({ title, description, stat, icon, onShare, onDismiss, shareLabel = "Share", className, ...props }, ref) => (
  <section ref={ref} role="status" className={cn("relative w-80 overflow-hidden rounded-2xl border border-primary/30 bg-card p-5 text-center text-card-foreground", className)} {...props}>
    <span aria-hidden className="absolute -top-10 left-1/2 size-32 -translate-x-1/2 rounded-full bg-primary/10 blur-2xl" />
    {onDismiss && <button type="button" aria-label="Dismiss" onClick={onDismiss} className="absolute right-2 top-2 size-8 cursor-pointer rounded-full text-xs text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">✕</button>}
    <div className="relative space-y-2">
      {icon && <div aria-hidden className="text-3xl">{icon}</div>}
      {stat && <p className="text-4xl font-bold tabular-nums text-primary">{stat}</p>}
      <h3 className="text-base font-semibold">{title}</h3>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
      {onShare && <button type="button" onClick={onShare} className="mt-2 min-h-9 cursor-pointer rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{shareLabel}</button>}
    </div>
  </section>
));
MilestoneCard.displayName = "MilestoneCard";

export { MilestoneCard };
