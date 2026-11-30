"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface ThankYouEntry {
  id: string;
  gift: string;
  giver: string;
  sent: boolean;
}

export interface RegistryThankYouTrackerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  eventName?: string;
  entries?: ThankYouEntry[];
  onMarkSent?: (id: ThankYouEntry["id"], sent: boolean) => void;
}

const DEFAULT_ENTRIES: ThankYouEntry[] = [
  { id: "ty-1", gift: "Espresso maker", giver: "Asha", sent: true },
  { id: "ty-2", gift: "Linen set", giver: "Dev", sent: true },
  { id: "ty-3", gift: "Cookbook bundle", giver: "Lena", sent: false },
  { id: "ty-4", gift: "Planter trio", giver: "Priya", sent: false },
];

const RegistryThankYouTracker = React.forwardRef<HTMLDivElement, RegistryThankYouTrackerProps>(
  (
    {
      className,
      eventName = "Meera's housewarming",
      entries = DEFAULT_ENTRIES,
      onMarkSent,
      ...props
    },
    ref
  ) => {
    const [state, setState] = React.useState(() => Object.fromEntries(entries.map((e) => [e.id, e.sent])));
    const sent = entries.filter((e) => state[e.id]).length;
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">Thank-you notes</h3>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
            {sent}/{entries.length} sent
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{eventName}</p>
        <ul className="mt-3 space-y-1.5">
          {entries.map((e) => {
            const done = !!state[e.id];
            return (
              <li key={e.id}>
                <label className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1.5 transition-colors hover:bg-muted">
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={(ev) => {
                      setState((s) => ({ ...s, [e.id]: ev.target.checked }));
                      onMarkSent?.(e.id, ev.target.checked);
                    }}
                    className="h-3.5 w-3.5 accent-current"
                  />
                  <span className={cn("min-w-0 flex-1 text-sm", done ? "text-muted-foreground line-through" : "text-foreground")}>
                    {e.giver} <span className="text-muted-foreground">- {e.gift}</span>
                  </span>
                  {done ? (
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-success">
                      <CheckIcon className="h-3 w-3" aria-hidden />
                      Sent
                    </span>
                  ) : null}
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
RegistryThankYouTracker.displayName = "RegistryThankYouTracker";

export { RegistryThankYouTracker };
