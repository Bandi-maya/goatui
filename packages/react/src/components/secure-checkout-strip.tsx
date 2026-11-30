"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ShieldIcon } from "../lib/icons";

export interface TrustBadge {
  id: string;
  label: string;
  detail?: string;
}

export interface SecureCheckoutStripProps extends React.HTMLAttributes<HTMLDivElement> {
  badges?: TrustBadge[];
}

const DEFAULT_BADGES: TrustBadge[] = [
  { id: "tb-1", label: "256-bit TLS", detail: "Encrypted" },
  { id: "tb-2", label: "PCI DSS L1", detail: "Certified" },
  { id: "tb-3", label: "3D Secure", detail: "Verified" },
  { id: "tb-4", label: "7-day returns", detail: "Guaranteed" },
];

const SecureCheckoutStrip = React.forwardRef<HTMLDivElement, SecureCheckoutStripProps>(
  ({ className, badges = DEFAULT_BADGES, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card px-3 py-2",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04)]",
        className
      )}
      {...props}
    >
      <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        {badges.map((b) => (
          <li key={b.id} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <ShieldIcon className="h-3 w-3 text-success" aria-hidden />
            <span className="font-medium text-foreground">{b.label}</span>
            {b.detail ? <span>· {b.detail}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  )
);
SecureCheckoutStrip.displayName = "SecureCheckoutStrip";

export { SecureCheckoutStrip };
