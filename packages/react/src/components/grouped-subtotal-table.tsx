"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronRightIcon } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface SubtotalRow {
  label: string;
  amount: number;
}

export interface SubtotalGroup {
  group: string;
  rows: SubtotalRow[];
}

export interface GroupedSubtotalTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  groups?: SubtotalGroup[];
  defaultOpen?: string[];
  formatAmount?: (amount: number) => string;
  /** Column heading for the label column. */
  labelHeader?: string;
  amountHeader?: string;
}

const DEMO_GROUPS: SubtotalGroup[] = [
  { group: "Travel", rows: [{ label: "Flights - Bengaluru", amount: 18400 }, { label: "Hotel - 3 nights", amount: 12600 }, { label: "Cabs", amount: 2140 }] },
  { group: "Software", rows: [{ label: "Figma team", amount: 4500 }, { label: "Vercel Pro", amount: 1650 }, { label: "Linear", amount: 830 }] },
  { group: "Office", rows: [{ label: "Coffee + snacks", amount: 3400 }, { label: "Standing desk", amount: 21900 }] },
];

const inr0 = (n: number) => n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

/** Expense groups that collapse, each with a computed subtotal row. */
const GroupedSubtotalTable = React.forwardRef<HTMLDivElement, GroupedSubtotalTableProps>(
  ({ groups = DEMO_GROUPS, defaultOpen = ["Travel"], formatAmount = inr0, labelHeader = "Expense", amountHeader = "Amount", className, ...props }, ref) => {
    const [open, setOpen] = React.useState<Set<string>>(new Set(defaultOpen));
    const toggle = (g: string) =>
      setOpen((s) => {
        const x = new Set(s);
        if (x.has(g)) x.delete(g);
        else x.add(g);
        return x;
      });
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <th className="px-3 py-2.5">{labelHeader}</th>
              <th className="px-3 py-2.5 text-right">{amountHeader}</th>
            </tr>
          </thead>
          {groups.map((g) => {
            const isOpen = open.has(g.group);
            const sub = g.rows.reduce((a, r) => a + r.amount, 0);
            return (
              <tbody key={g.group} className="border-b border-border last:border-0">
                <tr
                  aria-expanded={isOpen}
                  onClick={() => toggle(g.group)}
                  className={cn("cursor-pointer bg-muted/40 transition-colors hover:bg-muted/70", FOCUS_RING)}
                >
                  <td className="px-3 py-2.5 font-bold text-foreground">
                    <span className={cn("mr-1.5 inline-block text-muted-foreground transition-transform duration-150", isOpen && "rotate-90")}>
                      <ChevronRightIcon size={12} />
                    </span>
                    {g.group}
                  </td>
                  <td className="px-3 py-2.5 text-right font-bold tabular-nums text-foreground">{formatAmount(sub)}</td>
                </tr>
                {isOpen && (
                  <>
                    {g.rows.map((r) => (
                      <tr key={r.label}>
                        <td className="px-3 py-2 pl-9 text-foreground">{r.label}</td>
                        <td className="px-3 py-2 text-right tabular-nums text-foreground">{formatAmount(r.amount)}</td>
                      </tr>
                    ))}
                    <tr className="border-t border-border bg-muted/20">
                      <td className="px-3 py-2 pl-9 text-[12px] font-semibold text-muted-foreground">Subtotal</td>
                      <td className="px-3 py-2 text-right text-[12px] font-semibold tabular-nums text-muted-foreground">{formatAmount(sub)}</td>
                    </tr>
                  </>
                )}
              </tbody>
            );
          })}
        </table>
      </div>
    );
  }
);
GroupedSubtotalTable.displayName = "GroupedSubtotalTable";

export { GroupedSubtotalTable };
