"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface PullToRefreshProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Called when a full pull releases. */
  onRefresh?: () => void;
  /** Pull distance in px that triggers a refresh. */
  threshold?: number;
  children: React.ReactNode;
}

/** Pull down at the top of the content to arm and fire a refresh. */
const PullToRefresh = React.forwardRef<HTMLDivElement, PullToRefreshProps>(
  ({ onRefresh, threshold = 64, className, children, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [pull, setPull] = React.useState(0);
    const [refreshing, setRefreshing] = React.useState(false);
    const startY = React.useRef<number | null>(null);
    const inner = React.useRef<HTMLDivElement | null>(null);

    const atTop = () => {
      const el = inner.current;
      return !el || el.scrollTop <= 0;
    };

    const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (atTop()) startY.current = e.clientY;
    };
    const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (startY.current === null || refreshing) return;
      const dy = e.clientY - startY.current;
      if (dy > 0 && atTop()) setPull(Math.min(dy * 0.5, threshold * 1.6));
      else setPull(0);
    };
    const onUp = () => {
      if (startY.current === null) return;
      startY.current = null;
      if (pull >= threshold && !refreshing) {
        setRefreshing(true);
        onRefresh?.();
        setTimeout(() => setRefreshing(false), 900);
      }
      setPull(0);
    };

    const armed = pull >= threshold;
    const progress = Math.min(1, pull / threshold);

    return (
      <div
        ref={(node) => {
          inner.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("relative overflow-auto", className)}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        {...props}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2"
          style={{ opacity: pull > 4 || refreshing ? 1 : 0 }}
        >
          <motion.div
            className={cn(
              "mt-2 grid h-9 w-9 place-items-center rounded-full border border-border bg-card shadow",
              refreshing && "border-primary/50"
            )}
            animate={reduce ? {} : { y: refreshing ? 0 : pull * 0.4 }}
            transition={{ duration: 0 }}
          >
            <motion.svg
              width="16" height="16" viewBox="0 0 16 16"
              className={cn(armed || refreshing ? "text-primary" : "text-muted-foreground")}
              animate={refreshing && !reduce ? { rotate: 360 } : { rotate: progress * 270 }}
              transition={refreshing && !reduce ? { duration: 0.8, repeat: Infinity, ease: "linear" } : { duration: 0 }}
              aria-hidden="true"
            >
              <path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 1.5v3h-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          </motion.div>
        </div>
        <motion.div animate={reduce ? {} : { y: refreshing ? 44 : pull }} transition={{ duration: pull ? 0 : 0.25 }}>
          {children}
        </motion.div>
      </div>
    );
  }
);
PullToRefresh.displayName = "PullToRefresh";

export { PullToRefresh };
