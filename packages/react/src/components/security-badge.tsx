"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { LockIcon, ShieldCheckIcon } from "./trust-icons";

export interface SecurityBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** What is protected, such as "Payments". */
  title?: string;
  /** Standards or controls listed under the title. */
  items?: string[];
  /** "lock" for a padlock, "shield" for a shield. */
  icon?: "lock" | "shield";
}

/** A security badge: round icon seat, a title, and a short list of controls (encryption, standards). */
const SecurityBadge = React.forwardRef<HTMLDivElement, SecurityBadgeProps>(({ title = "Secure checkout", items = ["256-bit TLS encryption", "PCI DSS compliant"], icon = "shield", className, ...props }, ref) => {
  const Icon = icon === "lock" ? LockIcon : ShieldCheckIcon;
  return (
    <div ref={ref} className={cn("inline-flex max-w-full items-center gap-3 rounded-2xl border border-border bg-card p-3 pr-5", className)} {...props}>
      <span aria-hidden className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Icon className="h-5 w-5" /></span>
      <div className="min-w-0"><p className="m-0 text-sm font-semibold text-foreground">{title}</p><ul className="m-0 list-none p-0">{items.map((i) => <li key={i} className="text-xs leading-5 text-muted-foreground">{i}</li>)}</ul></div>
    </div>
  );
});
SecurityBadge.displayName = "SecurityBadge";

export { SecurityBadge };
