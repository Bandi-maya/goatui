"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { FooterLinkCols, useMotionOk, type FooterColumn } from "../lib/sections";
import { cn } from "../lib/utils";

export interface StatusFooterDay {
  /** Short label for the day, e.g. "Nov 24". */
  label: string;
  /** Uptime percentage, 0-100. */
  uptime: number;
}

export interface StatusFooterProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onChange"> {
  "aria-label": string;
  statusText?: string;
  heading?: string;
  sub?: string;
  days?: StatusFooterDay[];
  columns?: FooterColumn[];
}

/** Status footer with a keyboard-navigable uptime strip. */
const StatusFooter = React.forwardRef<HTMLElement, StatusFooterProps>(
  ({ className, "aria-label": ariaLabel, statusText, heading, sub, days = [], columns = [], ...props }, ref) => {
    const ok = useMotionOk();
    const localRef = React.useRef<HTMLDivElement | null>(null);
    const inView = useInView(localRef, { once: true, amount: 0.4 });
    const n = days.length;
    const [a, setA] = React.useState(Math.max(0, n - 1));
    const avg = n > 0 ? days.reduce((s, v) => s + v.uptime, 0) / n : 0;
    const active = Math.min(a, n - 1);
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 sm:items-end">
            <div>
              {statusText && (
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                  {statusText}
                </p>
              )}
              {heading && <h2 className="mt-2 text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{heading}</h2>}
              {sub && <p className="mt-2 text-sm tabular-nums text-muted-foreground">{n > 0 ? `${avg.toFixed(2)}% ${sub}` : sub}</p>}
            </div>
            {n > 0 && (
              <div>
                <div
                  ref={localRef}
                  className="flex h-12 items-end gap-[2px] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  role="group"
                  tabIndex={0}
                  aria-label={`Daily uptime, last ${n} days`}
                  aria-describedby="status-footer-tip"
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") {
                      e.preventDefault();
                      setA(Math.max(0, active - 1));
                    }
                    if (e.key === "ArrowRight") {
                      e.preventDefault();
                      setA(Math.min(n - 1, active + 1));
                    }
                    if (e.key === "Home") {
                      e.preventDefault();
                      setA(0);
                    }
                    if (e.key === "End") {
                      e.preventDefault();
                      setA(n - 1);
                    }
                  }}
                >
                  {days.map((d, i) => (
                    <motion.i
                      key={`${d.label}-${i}`}
                      aria-hidden="true"
                      onMouseEnter={() => setA(i)}
                      initial={false}
                      animate={{ scaleY: inView || !ok ? (active === i ? 1.25 : 1) : 0.1, opacity: active === i ? 1 : 0.7 }}
                      transition={{ type: "spring", stiffness: 420, damping: 18 }}
                      style={{ transformOrigin: "bottom" }}
                      className={cn("h-full flex-1 rounded-sm", d.uptime < 99 ? "bg-destructive" : d.uptime < 99.5 ? "bg-primary/40" : "bg-primary")}
                    />
                  ))}
                </div>
                <p id="status-footer-tip" role="status" className="mt-2 text-xs tabular-nums text-muted-foreground">
                  <b className="text-foreground">{days[active]?.label}</b>
                  {days[active] ? ` · ${days[active].uptime.toFixed(2)}% uptime` : ""}
                </p>
              </div>
            )}
          </div>
          <FooterLinkCols columns={columns} className="mt-10" />
        </div>
      </section>
    );
  }
);
StatusFooter.displayName = "StatusFooter";

export { StatusFooter };
