"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { StatusChip, toneForStatus, ChevronRightIcon } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface ExpandingInvoice {
  id: string;
  client: string;
  date: string;
  status: string;
  amount: number;
  items: number;
  method: string;
  owner: string;
}

export interface ExpandingInvoiceTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  invoices?: ExpandingInvoice[];
  /** Format the amount cell and detail values. */
  formatAmount?: (amount: number) => string;
  /** Controlled open invoice id. */
  openId?: string | null;
  defaultOpenId?: string | null;
  onOpenChange?: (id: string | null) => void;
}

const DEMO_INVOICES: ExpandingInvoice[] = [
  { id: "INV-2041", client: "Northwind Labs", amount: 4280.0, date: "2026-11-02", status: "Paid", items: 6, method: "UPI", owner: "Asha" },
  { id: "INV-2042", client: "Kite Systems", amount: 1199.5, date: "2026-11-05", status: "Pending", items: 2, method: "Card", owner: "Rohan" },
  { id: "INV-2043", client: "Arbor Coffee Co", amount: 8640.25, date: "2026-11-09", status: "Paid", items: 11, method: "Bank", owner: "Meera" },
  { id: "INV-2044", client: "Lumen Health", amount: 2310.0, date: "2026-11-14", status: "Overdue", items: 4, method: "Card", owner: "Dev" },
  { id: "INV-2045", client: "Pico Robotics", amount: 590.75, date: "2026-11-18", status: "Pending", items: 1, method: "UPI", owner: "Sana" },
];

const inr = (n: number) => n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });

/** Invoice table whose rows spring open into a detail panel. */
const ExpandingInvoiceTable = React.forwardRef<HTMLDivElement, ExpandingInvoiceTableProps>(
  ({ invoices = DEMO_INVOICES, formatAmount = inr, openId, defaultOpenId = "INV-2041", onOpenChange, className, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [inner, setInner] = React.useState<string | null>(defaultOpenId);
    const open = openId !== undefined ? openId : inner;
    const setOpen = (id: string | null) => {
      if (openId === undefined) setInner(id);
      onOpenChange?.(id);
    };
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <th className="w-8 px-3 py-2.5" />
              <th className="px-3 py-2.5">Invoice</th>
              <th className="px-3 py-2.5">Client</th>
              <th className="px-3 py-2.5">Date</th>
              <th className="px-3 py-2.5">Status</th>
              <th className="px-3 py-2.5 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {invoices.map((inv) => {
              const isOpen = open === inv.id;
              return (
                <React.Fragment key={inv.id}>
                  <tr
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : inv.id)}
                    className={cn("cursor-pointer transition-colors hover:bg-muted/40", FOCUS_RING)}
                  >
                    <td className="px-3 py-2.5">
                      <motion.span animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.15 }} className="inline-block text-muted-foreground">
                        <ChevronRightIcon size={13} />
                      </motion.span>
                    </td>
                    <td className="px-3 py-2.5 tabular-nums"><strong className="font-semibold text-foreground">{inv.id}</strong></td>
                    <td className="px-3 py-2.5 text-foreground">{inv.client}</td>
                    <td className="px-3 py-2.5 tabular-nums text-muted-foreground">{inv.date}</td>
                    <td className="px-3 py-2.5"><StatusChip tone={toneForStatus(inv.status)}>{inv.status}</StatusChip></td>
                    <td className="px-3 py-2.5 text-right tabular-nums"><strong className="font-semibold text-foreground">{formatAmount(inv.amount)}</strong></td>
                  </tr>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <tr className="bg-muted/30">
                        <td colSpan={6} className="p-0">
                          <motion.div
                            initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: reduceMotion ? 0.1 : 0.22, ease: [0.32, 0.72, 0, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="grid grid-cols-1 gap-3 px-4 py-3 sm:grid-cols-3">
                              <div><h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Line items</h4><p className="mt-0.5 tabular-nums text-[13px] text-foreground">{inv.items} items</p></div>
                              <div><h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Payment method</h4><p className="mt-0.5 text-[13px] text-foreground">{inv.method}</p></div>
                              <div><h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Owner</h4><p className="mt-0.5 text-[13px] text-foreground">{inv.owner}</p></div>
                            </div>
                          </motion.div>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }
);
ExpandingInvoiceTable.displayName = "ExpandingInvoiceTable";

export { ExpandingInvoiceTable };
