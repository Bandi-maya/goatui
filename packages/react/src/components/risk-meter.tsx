"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RiskMeterProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  /** 0 (conservative) to 100 (aggressive). */
  value: number;
  lowLabel?: string;
  highLabel?: string;
  /** Verbal summary under the gauge. */
  summary?: string;
}

/** Semicircular risk gauge with a token-shaded arc and a verbal readout. */
const RiskMeter = React.forwardRef<HTMLElement, RiskMeterProps>(
  ({ className, "aria-label": ariaLabel, title, value, lowLabel = "Conservative", highLabel = "Aggressive", summary, ...props }, ref) => {
    const v = Math.max(0, Math.min(100, value));
    const angle = (v / 100) * 180;
    const rad = ((180 - angle) * Math.PI) / 180;
    const x = 60 + 50 * Math.cos(rad);
    const y = 60 - 50 * Math.sin(rad);
    const large = angle > 180 ? 1 : 0;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-xs px-4 py-10 text-center sm:px-6">
          {title && <h2 className="text-base font-semibold tracking-tight text-foreground">{title}</h2>}
          <svg
            viewBox="0 0 120 70"
            className={cn("mx-auto w-full max-w-[240px]", title && "mt-4")}
            role="meter"
            aria-label={ariaLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(v)}
          >
            <path d="M10 60 A50 50 0 0 1 110 60" fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-muted" />
            {v > 0 && (
              <path
                d={`M10 60 A50 50 0 0 ${large} ${x.toFixed(1)} ${y.toFixed(1)}`}
                fill="none"
                strokeWidth="10"
                strokeLinecap="round"
                className="stroke-primary"
              />
            )}
            <circle cx={x} cy={y} r="6" className="fill-primary" />
          </svg>
          <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>{lowLabel}</span>
            <span>{highLabel}</span>
          </div>
          {summary && <p className="mt-2 text-sm text-muted-foreground">{summary}</p>}
        </div>
      </section>
    );
  }
);
RiskMeter.displayName = "RiskMeter";

export { RiskMeter };
