"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { LockIcon, RefreshIcon, ShieldCheckIcon, TruckIcon } from "./trust-icons";

export type TrustBadgeKind = "secure-payment" | "free-returns" | "free-shipping" | "money-back";
export interface TrustBadgeItem { kind: TrustBadgeKind; /** Override the default label. */ label?: string }

export interface TrustBadgeRowProps extends React.HTMLAttributes<HTMLUListElement> {
  badges: TrustBadgeItem[];
}

const DEFAULTS: Record<TrustBadgeKind, { label: string; Icon: typeof LockIcon }> = {
  "secure-payment": { label: "Secure payment", Icon: LockIcon },
  "free-returns": { label: "Free returns", Icon: RefreshIcon },
  "free-shipping": { label: "Free shipping", Icon: TruckIcon },
  "money-back": { label: "Money-back guarantee", Icon: ShieldCheckIcon },
};

/** A wrapping row of trust badges. Each is a rounded pill with its own icon; they keep natural width and wrap onto new lines on phones. */
const TrustBadgeRow = React.forwardRef<HTMLUListElement, TrustBadgeRowProps>(({ badges, className, ...props }, ref) => (
  <ul ref={ref} aria-label="Why shop with us" className={cn("m-0 flex max-w-full list-none flex-wrap gap-2 p-0", className)} {...props}>
    {badges.map((b) => { const { label, Icon } = DEFAULTS[b.kind]; return (
      <li key={b.kind} className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card px-3.5 text-sm text-foreground"><Icon className="h-4 w-4 shrink-0 text-muted-foreground" />{b.label ?? label}</li>
    ); })}
  </ul>
));
TrustBadgeRow.displayName = "TrustBadgeRow";

export { TrustBadgeRow };
