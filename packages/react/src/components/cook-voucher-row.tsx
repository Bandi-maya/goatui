"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CookVoucherResult = "none" | "valid" | "used" | "expired" | "unknown";

export interface CookVoucherRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Result of the code the parent checked. */
  result: CookVoucherResult;
  /** Value of a valid voucher, for example $20.00 off. */
  value?: string;
  /** Called with the typed code when Apply is pressed. */
  onApply?: (code: string) => void;
}

const VW: Record<CookVoucherResult, string> = { none: "No voucher applied", valid: "Voucher applied", used: "Voucher already used", expired: "Voucher expired", unknown: "Code not recognised" };
const VB: Record<CookVoucherResult, string> = { none: "border-border", valid: "border-success", used: "border-dashed border-warning", expired: "border-dashed border-warning", unknown: "border-destructive" };

/** A voucher row. A code field with an Apply button, and the result the parent passes in written out (No voucher applied, Voucher applied, Voucher already used, Voucher expired, Code not recognised) with a success, warning or destructive frame. The row never checks the code itself, the parent does. */
const CookVoucherRow = React.forwardRef<HTMLDivElement, CookVoucherRowProps>(({ result, value, onApply, className, ...props }, ref) => {
  const [code, setCode] = React.useState("");
  const id = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", VB[result], className)} {...props}>
      <label htmlFor={id} className="text-xs text-muted-foreground">Voucher code</label>
      <div className="mt-1 flex gap-2"><input id={id} value={code} onChange={(e) => setCode(e.target.value)} autoComplete="off" className="min-h-10 min-w-0 flex-1 rounded-md border-2 border-border bg-card px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" /><button type="button" disabled={code.trim() === ""} onClick={() => onApply?.(code.trim())} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Apply</button></div>
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{result === "valid" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{VW[result]}{result === "valid" && value ? `, ${value}` : ""}</p>
    </div>
  );
});
CookVoucherRow.displayName = "CookVoucherRow";

export { CookVoucherRow };
