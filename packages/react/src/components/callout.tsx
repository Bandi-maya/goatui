"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CalloutVariant = "note" | "tip" | "warning" | "danger";

export interface CalloutProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: CalloutVariant;
  title?: React.ReactNode;
  children?: React.ReactNode;
}

const STYLES: Record<CalloutVariant, { box: string; icon: string; defaultTitle: string }> = {
  note: { box: "border-primary/30 bg-primary/5", icon: "text-primary", defaultTitle: "Note" },
  tip: { box: "border-success/30 bg-success/5", icon: "text-success", defaultTitle: "Tip" },
  warning: { box: "border-warning/30 bg-warning/5", icon: "text-warning", defaultTitle: "Warning" },
  danger: { box: "border-destructive/30 bg-destructive/5", icon: "text-destructive", defaultTitle: "Danger" },
};

const ICONS: Record<CalloutVariant, React.ReactNode> = {
  note: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>,
  tip: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" /></svg>,
  warning: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>,
  danger: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>,
};

/** Docs admonition / callout block (note, tip, warning, danger). */
export const Callout = React.forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { className, variant = "note", title, children, ...props }, ref
) {
  const s = STYLES[variant];
  return (
    <div ref={ref} role="note" className={cn("flex gap-3 rounded-lg border p-4", s.box, className)} {...props}>
      <span className={cn("mt-0.5 shrink-0", s.icon)} aria-hidden>{ICONS[variant]}</span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground">{title ?? s.defaultTitle}</p>
        {children && <div className="mt-1 text-sm leading-relaxed text-muted-foreground">{children}</div>}
      </div>
    </div>
  );
});
