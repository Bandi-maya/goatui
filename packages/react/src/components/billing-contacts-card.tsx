"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, PlusIcon, TrashIcon } from "../lib/icons";

export interface BillingContact {
  id: string;
  email: string;
  isPrimary?: boolean;
}

export interface BillingContactsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  contacts?: BillingContact[];
  onAdd?: (email: string) => void;
  onRemove?: (id: BillingContact["id"]) => void;
  onSetPrimary?: (id: BillingContact["id"]) => void;
}

const DEFAULT_CONTACTS: BillingContact[] = [
  { id: "c-1", email: "accounts@studio.example", isPrimary: true },
  { id: "c-2", email: "bandi@studio.example" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BillingContactsCard = React.forwardRef<HTMLDivElement, BillingContactsCardProps>(
  ({ className, contacts = DEFAULT_CONTACTS, onAdd, onRemove, onSetPrimary, ...props }, ref) => {
    const [email, setEmail] = React.useState("");
    const [error, setError] = React.useState<string | null>(null);

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      const v = email.trim();
      if (!EMAIL_RE.test(v)) {
        setError("Enter a valid email address.");
        return;
      }
      setError(null);
      onAdd?.(v);
      setEmail("");
    };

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
        <h3 className="font-serif text-lg text-foreground">Billing contacts</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Invoices, receipts and payment reminders go to these addresses.
        </p>
        <ul className="mt-3 space-y-2">
          {contacts.map((c) => (
            <li key={c.id} className="flex items-center gap-3 rounded-md border border-border p-2.5">
              <span className="min-w-0 flex-1 truncate text-sm text-foreground">{c.email}</span>
              {c.isPrimary ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                  <CheckIcon className="h-3 w-3" aria-hidden />
                  Primary
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onSetPrimary?.(c.id)}
                  className="shrink-0 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Make primary
                </button>
              )}
              <button
                type="button"
                onClick={() => onRemove?.(c.id)}
                aria-label={`Remove ${c.email}`}
                className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              >
                <TrashIcon className="h-3.5 w-3.5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={submit} className="mt-3 border-t border-dashed border-border pt-3">
          <div className="flex gap-2">
            <input
              aria-label="Billing email"
              type="text"
              inputMode="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-w-0 flex-1 rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <PlusIcon className="h-3.5 w-3.5" aria-hidden />
              Add
            </button>
          </div>
          {error ? (
            <p role="alert" className="mt-1.5 text-[11px] text-destructive">
              {error}
            </p>
          ) : null}
        </form>
      </div>
    );
  }
);
BillingContactsCard.displayName = "BillingContactsCard";

export { BillingContactsCard };
