"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconChevronDown } from "../lib/sections";

export type CalloutBoxVariant = "note" | "tip" | "warning";

export interface CalloutBoxProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  variant?: CalloutBoxVariant;
  title?: string;
  children?: React.ReactNode;
  /** Controlled open state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const ACCENT: Record<CalloutBoxVariant, { bar: string; icon: string; label: string }> = {
  note: { bar: "border-l-primary", icon: "text-primary", label: "Note" },
  tip: { bar: "border-l-success", icon: "text-success", label: "Tip" },
  warning: { bar: "border-l-warning", icon: "text-warning", label: "Warning" },
};

/** Collapsible in-article callout with an accent bar; body folds away behind its header. */
const CalloutBox = React.forwardRef<HTMLElement, CalloutBoxProps>(
  ({ className, "aria-label": ariaLabel, variant = "note", title, children, open, defaultOpen = true, onOpenChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const a = ACCENT[variant];
    const toggle = () => {
      if (open === undefined) setInner(!isOpen);
      onOpenChange?.(!isOpen);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <aside className={cn("mx-auto max-w-3xl px-4 sm:px-6")}>
          <div className={cn("rounded-xl border border-border border-l-4 bg-muted/40", a.bar)}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={toggle}
              className="flex min-h-11 w-full items-center gap-2 rounded-xl px-4 py-2 text-left text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span aria-hidden className={cn("inline-block size-2 rounded-full bg-current", a.icon)} />
              <span className="min-w-0 flex-1">{title ?? a.label}</span>
              <IconChevronDown
                size={16}
                className={cn("shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none", isOpen && "rotate-180")}
              />
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none",
                isOpen ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"
              )}
            >
              <div className="overflow-hidden">
                {children && <div className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">{children}</div>}
              </div>
            </div>
          </div>
        </aside>
      </section>
    );
  }
);
CalloutBox.displayName = "CalloutBox";

export { CalloutBox };
