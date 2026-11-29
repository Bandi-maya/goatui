"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

export interface AlertSummaryItem {
  id: string;
  label: string; // what is wrong, human readable
  onSelect?: () => void; // usually scrolls to / focuses the field
}

export interface AlertSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  items?: AlertSummaryItem[];
  onDismiss?: () => void;
}

// Form error summary for the top of a submitted form: one titled box listing
// every problem as a tappable row that jumps to the field. NN/g pattern -
// distinct from AlertInline (single message under one field) and AlertCallout
// (single general notice). Rows are 44px so they are easy to hit on a phone.
const AlertSummary = React.forwardRef<HTMLDivElement, AlertSummaryProps>(
  ({ className, title = "Fix 3 things to continue", items = [], onDismiss, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    return (
      <AnimatePresence initial={false}>
        {items.length > 0 && (
          <motion.div
            ref={ref}
            role="alert"
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.12, ease: "easeIn" } }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className={clsx(
              "w-full max-w-full overflow-hidden rounded-md border border-border bg-card",
              "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
              className
            )}
            {...(props as any)}
          >
            <div className="flex items-center justify-between gap-2 border-b border-border px-3.5 py-3 sm:px-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <span
                  aria-hidden
                  className="flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold text-white"
                  style={{ backgroundColor: "hsl(var(--destructive, 0 84% 60%))" }}
                >
                  {items.length}
                </span>
                {title}
              </p>
              {onDismiss && (
                <button
                  onClick={onDismiss}
                  aria-label="Dismiss summary"
                  className="flex h-11 w-11 -my-3 -mr-2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            <ul className="flex flex-col p-1.5">
              {items.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT, delay: 0.06 + i * 0.05 }}
                >
                  <button
                    onClick={item.onSelect}
                    className="flex min-h-[44px] w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-muted"
                  >
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: "hsl(var(--destructive, 0 84% 60%))" }}
                    />
                    <span className="flex-1 text-[13px] font-medium leading-snug text-foreground">
                      {item.label}
                    </span>
                    <svg
                      aria-hidden
                      width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                      className="shrink-0 text-muted-foreground"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
);
AlertSummary.displayName = "AlertSummary";

export { AlertSummary };

const fieldCls =
  "w-full rounded-md border border-border bg-card px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring";

export default function AlertSummaryDemo() {
  const [show, setShow] = React.useState(true);
  const refs = {
    email: React.useRef<HTMLInputElement>(null),
    password: React.useRef<HTMLInputElement>(null),
    handle: React.useRef<HTMLInputElement>(null),
  };
  const items: AlertSummaryItem[] = [
    { id: "email", label: "Email is incomplete - add the part after @", onSelect: () => refs.email.current?.focus() },
    { id: "password", label: "Password needs at least one number", onSelect: () => refs.password.current?.focus() },
    { id: "handle", label: "That username is already taken", onSelect: () => refs.handle.current?.focus() },
  ];
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <AlertSummary
        title={show ? `Fix ${items.length} things to continue` : ""}
        items={show ? items : []}
        onDismiss={() => setShow(false)}
      />
      <input ref={refs.email} placeholder="Email" defaultValue="maya@" className={fieldCls} />
      <input ref={refs.password} placeholder="Password" type="password" defaultValue="goat" className={fieldCls} />
      <input ref={refs.handle} placeholder="Username" defaultValue="bandi" className={fieldCls} />
      {!show && (
        <button
          onClick={() => setShow(true)}
          className="min-h-[44px] rounded-md border border-border bg-card px-4 text-sm font-semibold text-foreground"
        >
          Submit again
        </button>
      )}
    </div>
  );
}
