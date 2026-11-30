"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronRightIcon } from "../lib/icons";

export interface FinanceInvoice {
  id: string;
  client: string;
  amount: number;
  dueLabel: string;
  status: "paid" | "sent" | "overdue" | "draft";
}

export interface InvoiceListPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  invoices?: FinanceInvoice[];
  currency?: string;
  onOpen?: (id: string) => void;
  onNewInvoice?: () => void;
}

const DEFAULT_INVOICES: FinanceInvoice[] = [
  { id: "INV-2041", client: "Acme Co", amount: 2400, dueLabel: "Due Dec 5", status: "sent" },
  { id: "INV-2040", client: "Nimbus Labs", amount: 980, dueLabel: "Paid Nov 28", status: "paid" },
  { id: "INV-2039", client: "Kite Works", amount: 1750, dueLabel: "Due Nov 20", status: "overdue" },
  { id: "INV-2038", client: "Fern Studio", amount: 620, dueLabel: "Draft", status: "draft" },
];

const STATUS_STYLES: Record<FinanceInvoice["status"], string> = {
  paid: "bg-success/15 text-success",
  sent: "bg-primary/10 text-primary",
  overdue: "bg-destructive/15 text-destructive",
  draft: "bg-muted text-muted-foreground",
};

/** Invoice list with status chips and an outstanding total header. */
const InvoiceListPanel = React.forwardRef<HTMLDivElement, InvoiceListPanelProps>(
  ({ invoices = DEFAULT_INVOICES, currency = "$", onOpen, onNewInvoice, className, ...props }, ref) => {
    const outstanding = invoices.filter((i) => i.status === "sent" || i.status === "overdue").reduce((s, i) => s + i.amount, 0);

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h3 className="text-base font-bold">Invoices</h3>
            <p className="text-xs text-muted-foreground">
              <b className="tabular-nums text-foreground">
                {currency}
                {outstanding.toLocaleString()}
              </b>{" "}
              outstanding
            </p>
          </div>
          {onNewInvoice ? (
            <button type="button" onClick={onNewInvoice} className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              New invoice
            </button>
          ) : null}
        </div>
        <ul className="divide-y divide-border">
          {invoices.map((inv) => (
            <li key={inv.id}>
              <button
                type="button"
                onClick={() => onOpen?.(inv.id)}
                className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{inv.client}</span>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {inv.id} · {inv.dueLabel}
                  </span>
                </span>
                <span className="text-sm font-bold tabular-nums">
                  {currency}
                  {inv.amount.toLocaleString()}
                </span>
                <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold capitalize", STATUS_STYLES[inv.status])}>{inv.status}</span>
                <ChevronRightIcon className="h-4 w-4 text-muted-foreground" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
InvoiceListPanel.displayName = "InvoiceListPanel";

export { InvoiceListPanel };
