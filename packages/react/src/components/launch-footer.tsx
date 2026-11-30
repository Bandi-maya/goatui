"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { FooterLinkCols, IconRocket, useMotionOk, type FooterColumn } from "../lib/sections";
import { cn } from "../lib/utils";

export interface LaunchFooterProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onChange"> {
  "aria-label": string;
  heading?: string;
  description?: string;
  columns?: FooterColumn[];
  /** Accessible name for the hold button. */
  launchLabel?: string;
  /** Milliseconds the button must be held. */
  holdDuration?: number;
  /** Called on launch; defaults to scrolling to the top of the page. */
  onLaunch?: () => void;
  holdingText?: string;
  launchedText?: string;
}

/** Press-and-hold footer: hold the rocket for a beat to launch back to the top. */
const LaunchFooter = React.forwardRef<HTMLElement, LaunchFooterProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      heading,
      description,
      columns = [],
      launchLabel = "Hold to launch back to the top",
      holdDuration = 1100,
      onLaunch,
      holdingText = "Hold for one second.",
      launchedText = "Launched. Welcome back to the top.",
      ...props
    },
    ref
  ) => {
    const ok = useMotionOk();
    const [holding, setHolding] = React.useState(false);
    const [launched, setLaunched] = React.useState(false);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const resetTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const fire = React.useCallback(() => {
      timer.current = null;
      setHolding(false);
      setLaunched(true);
      if (onLaunch) onLaunch();
      else {
        try {
          window.scrollTo({ top: 0, behavior: ok ? "smooth" : "auto" });
        } catch {
          /* no-op outside the browser */
        }
      }
      resetTimer.current = setTimeout(() => setLaunched(false), 1800);
    }, [onLaunch, ok]);
    const start = () => {
      if (launched || timer.current) return;
      setHolding(true);
      timer.current = setTimeout(fire, ok ? holdDuration : 0);
    };
    const cancel = () => {
      if (launched) return;
      if (timer.current) {
        clearTimeout(timer.current);
        timer.current = null;
      }
      setHolding(false);
    };
    React.useEffect(
      () => () => {
        if (timer.current) clearTimeout(timer.current);
        if (resetTimer.current) clearTimeout(resetTimer.current);
      },
      []
    );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 sm:items-center">
            <div>
              {heading && <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{heading}</h2>}
              {description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}
              <p className="mt-3 text-xs tabular-nums text-muted-foreground" role="status">
                {launched ? launchedText : holdingText}
              </p>
            </div>
            <div className="flex sm:justify-end">
              <button
                type="button"
                aria-label={launchLabel}
                onPointerDown={start}
                onPointerUp={cancel}
                onPointerLeave={cancel}
                onPointerCancel={cancel}
                onKeyDown={(e) => {
                  if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                    e.preventDefault();
                    start();
                  }
                }}
                onKeyUp={(e) => {
                  if (e.key === " " || e.key === "Enter") cancel();
                }}
                className="relative grid h-28 w-28 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg viewBox="0 0 120 120" aria-hidden="true" className="absolute inset-0 h-full w-full -rotate-90">
                  <circle cx="60" cy="60" r="54" className="stroke-muted" fill="none" strokeWidth="6" />
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    className="stroke-primary transition-[stroke-dashoffset] ease-linear motion-reduce:transition-none"
                    fill="none"
                    strokeWidth="6"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={holding ? 0 : 1}
                    style={{ transitionDuration: `${ok ? holdDuration : 0}ms` }}
                  />
                </svg>
                <motion.span
                  animate={{ y: launched ? -160 : 0 }}
                  transition={launched ? { type: "spring", stiffness: 60, damping: 12 } : { type: "spring", stiffness: 380, damping: 30 }}
                  className="text-foreground"
                >
                  <IconRocket size={36} />
                </motion.span>
              </button>
            </div>
          </div>
          <FooterLinkCols columns={columns} className="mt-10" />
        </div>
      </section>
    );
  }
);
LaunchFooter.displayName = "LaunchFooter";

export { LaunchFooter };
