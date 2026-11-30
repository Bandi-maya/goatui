"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card, smallBtn } from "../lib/status-kit";

export interface PayrollLine { label: string; amount: number }
export interface PayrollSummaryProps {
  period: string;
  headcount: number;
  earnings: readonly PayrollLine[];
  deductions: readonly PayrollLine[];
  currency?: string;
  locale?: string;
  /** Called when the run is approved. */
  onApprove?: () => void;
  approved?: boolean;
  className?: string;
}

/** Pay period totals. Net is earnings minus deductions; Approve asks once more before it commits. */
function PayrollSummary({ period, headcount, earnings, deductions, currency = "USD", locale = "en-US", onApprove, approved = false, className }: PayrollSummaryProps) {
  const [step, setStep] = React.useState<"idle" | "confirm" | "done">(approved ? "done" : "idle");
  const fmt = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
  const sum = (l: readonly PayrollLine[]) => l.reduce((a, b) => a + b.amount, 0);
  const gross = sum(earnings), ded = sum(deductions), net = gross - ded;
  const rows = (title: string, l: readonly PayrollLine[]) => (
    <div><h4 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</h4>
      <dl className="space-y-1 text-sm">{l.map((x) => <div key={x.label} className="flex justify-between"><dt className="text-muted-foreground">{x.label}</dt><dd className="tabular-nums text-foreground">{fmt(x.amount)}</dd></div>)}</dl></div>
  );
  return (
    <section aria-label={`Payroll ${period}`} className={cn(card, "w-full max-w-md space-y-4", className)}>
      <header className="flex items-baseline justify-between"><h3 className="text-sm font-semibold text-foreground">{period}</h3><span className="text-xs text-muted-foreground">{headcount} people</span></header>
      {rows("Earnings", earnings)}{rows("Deductions", deductions)}
      <div className="flex items-baseline justify-between border-t border-border pt-3"><span className="text-sm font-medium text-foreground">Net pay</span><span className="text-xl font-semibold tabular-nums text-foreground">{fmt(net)}</span></div>
      <p role="status" className="text-sm text-muted-foreground">{step === "done" ? "Payroll approved." : step === "confirm" ? `Approve ${fmt(net)} for ${headcount} people?` : "Waiting for approval."}</p>
      {step === "idle" && <button type="button" className={cn(smallBtn, "w-full bg-primary text-primary-foreground hover:bg-primary")} onClick={() => setStep("confirm")}>Approve payroll</button>}
      {step === "confirm" && <div className="flex gap-2"><button type="button" className={cn(smallBtn, "flex-1 bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { setStep("done"); onApprove?.(); }}>Confirm</button><button type="button" className={cn(smallBtn, "flex-1 border border-border")} onClick={() => setStep("idle")}>Cancel</button></div>}
    </section>
  );
}

export { PayrollSummary };
