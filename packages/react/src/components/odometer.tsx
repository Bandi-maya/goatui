"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface OdometerProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  value: number;
  /** Minimum digits; pads with zeros. */
  minDigits?: number;
  /** Group digits with thousands separators. */
  grouped?: boolean;
  /** Roll time in ms. */
  duration?: number;
}

/** Rolling digit counter. The real number is exposed through aria-label; the rolling digits are decorative. */
const Odometer = React.forwardRef<HTMLSpanElement, OdometerProps>(({ value, minDigits = 1, grouped = true, duration = 700, className, ...props }, ref) => {
  const v = Math.max(0, Math.floor(value));
  const digits = String(v).padStart(minDigits, "0").split("");
  const total = digits.length;
  return (
    <span ref={ref} role="img" aria-label={grouped ? v.toLocaleString("en-US") : String(v)} className={cn("inline-flex h-[1em] overflow-hidden tabular-nums leading-none", className)} {...props}>
      {digits.map((d, i) => (
        <React.Fragment key={total - i}>
          {grouped && i > 0 && (total - i) % 3 === 0 ? <span aria-hidden>,</span> : null}
          <span aria-hidden data-odometer-digit className="relative inline-block h-[1em] w-[0.62em] overflow-hidden">
            <span
              className="absolute left-0 top-0 flex flex-col transition-transform ease-out motion-reduce:transition-none"
              style={{ transform: `translateY(-${Number(d) * 10}%)`, transitionDuration: `${duration}ms` }}
            >
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n} className="block h-[1em] text-center leading-none">{n}</span>
              ))}
            </span>
          </span>
        </React.Fragment>
      ))}
    </span>
  );
});
Odometer.displayName = "Odometer";
export { Odometer };
