"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenfixImeiRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** IMEI as typed at the counter, digits only. */
  imei: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const luhn = (d: string) => { let s = 0; for (let i = 0; i < d.length; i++) { let n = Number(d[d.length - 1 - i]); if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9; } s += n; } return s % 10 === 0; };

/** An IMEI check row. The number in groups and the result in words (IMEI 15 digits, check digit valid, or does not match, or IMEI has 12 digits, needs 15). The check digit is tested with the Luhn sum. The frame turns to the warning token when the number fails. The number is a prop, nothing is looked up. */
const ScreenfixImeiRow = React.forwardRef<HTMLDivElement, ScreenfixImeiRowProps>(({ imei, className, ...props }, ref) => {
  const digits = imei.replace(/\D/g, "");
  const full = digits.length === 15;
  const ok = full && luhn(digits);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[ok ? "plain" : "warning"], className)} {...props}>
      <p className="font-mono text-sm font-semibold tracking-wider text-foreground">{digits.replace(/(\d{2})(\d{6})(\d{6})(\d{1})/, "$1 $2 $3 $4")}</p>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{full ? `IMEI 15 digits, check digit ${ok ? "valid" : "does not match"}` : `IMEI has ${digits.length} digits, needs 15`}</p>
    </div>
  );
});
ScreenfixImeiRow.displayName = "ScreenfixImeiRow";

export { ScreenfixImeiRow };
