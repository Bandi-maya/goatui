"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, PlusIcon, TrashIcon } from "../lib/icons";

export interface SavedPaymentMethod {
  id: string;
  brand: string;
  last4: string;
  expiry: string;
  isDefault?: boolean;
}

export interface PaymentMethodsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  methods?: SavedPaymentMethod[];
  title?: string;
  onSetDefault?: (id: SavedPaymentMethod["id"]) => void;
  onRemove?: (id: SavedPaymentMethod["id"]) => void;
  onAdd?: () => void;
}

const DEFAULT_METHODS: SavedPaymentMethod[] = [
  { id: "pm-1", brand: "Visa", last4: "4242", expiry: "08/28", isDefault: true },
  { id: "pm-2", brand: "Mastercard", last4: "5588", expiry: "11/26" },
  { id: "pm-3", brand: "RuPay", last4: "9012", expiry: "03/27" },
];

function CardGlyph({ brand }: { brand: string }) {
  return (
    <span
      className="flex h-8 w-11 shrink-0 items-center justify-center rounded border border-border bg-muted"
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
      </svg>
      <span className="sr-only">{brand}</span>
    </span>
  );
}

const PaymentMethodsCard = React.forwardRef<HTMLDivElement, PaymentMethodsCardProps>(
  ({ className, methods = DEFAULT_METHODS, title = "Payment methods", onSetDefault, onRemove, onAdd, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <h3 className="font-serif text-lg text-foreground">{title}</h3>
      <ul className="mt-3 space-y-2">
        {methods.map((m) => (
          <li
            key={m.id}
            className="flex items-center gap-3 rounded-md border border-border p-2.5"
          >
            <CardGlyph brand={m.brand} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm text-foreground">
                {m.brand} <span className="tabular-nums">····{m.last4}</span>
              </span>
              <span className="block text-[11px] tabular-nums text-muted-foreground">Expires {m.expiry}</span>
            </span>
            {m.isDefault ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                <CheckIcon className="h-3 w-3" aria-hidden />
                Default
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onSetDefault?.(m.id)}
                className="shrink-0 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
              >
                Make default
              </button>
            )}
            <button
              type="button"
              onClick={() => onRemove?.(m.id)}
              aria-label={`Remove ${m.brand} ending ${m.last4}`}
              className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
            >
              <TrashIcon className="h-3.5 w-3.5" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onAdd}
        className="mt-3 inline-flex items-center gap-1 rounded-md border border-dashed border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <PlusIcon className="h-3.5 w-3.5" aria-hidden />
        Add payment method
      </button>
    </div>
  )
);
PaymentMethodsCard.displayName = "PaymentMethodsCard";

export { PaymentMethodsCard };
