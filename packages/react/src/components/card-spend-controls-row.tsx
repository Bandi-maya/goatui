"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Switch } from "./switch";
import { CreditCardIcon, GlobeIcon, WalletIcon } from "../lib/icons";

export type SpendControl = "online" | "abroad" | "atm";

export interface CardSpendControlsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  cardLabel?: string;
  controls?: Record<SpendControl, boolean>;
  onToggle?: (control: SpendControl, enabled: boolean) => void;
}

const META: { id: SpendControl; label: string; detail: string }[] = [
  { id: "online", label: "Online", detail: "Websites and apps" },
  { id: "abroad", label: "Abroad", detail: "International terminals" },
  { id: "atm", label: "ATM", detail: "Cash withdrawals" },
];

function ControlIcon({ id, className }: { id: SpendControl; className?: string }) {
  if (id === "online") return <GlobeIcon className={className} />;
  if (id === "abroad") return <CreditCardIcon className={className} />;
  return <WalletIcon className={className} />;
}

const CardSpendControlsRow = React.forwardRef<HTMLDivElement, CardSpendControlsRowProps>(
  ({ cardLabel = "•• 6294", controls = { online: true, abroad: false, atm: true }, onToggle, className, ...props }, ref) => {
    const [state, setState] = React.useState(controls);

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[360px] rounded-2xl border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        <span className="block px-1 pb-1 text-[11px] font-medium text-muted-foreground">Card controls {cardLabel}</span>
        <ul className="divide-y divide-border">
          {META.map((meta) => {
            const enabled = state[meta.id];
            return (
              <li key={meta.id} className="flex items-center gap-3 py-2.5">
                <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg", enabled ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
                  <ControlIcon id={meta.id} className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{meta.label}</span>
                  <span className="block text-[10px] text-muted-foreground">{meta.detail}</span>
                </span>
                <Switch
                  checked={enabled}
                  onCheckedChange={(next) => {
                    setState((s) => ({ ...s, [meta.id]: next }));
                    onToggle?.(meta.id, next);
                  }}
                  aria-label={`${meta.label} payments`}
                />
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
CardSpendControlsRow.displayName = "CardSpendControlsRow";

export { CardSpendControlsRow };
