"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Initials } from "../lib/initials";

export interface ApprovalRequest {
  id: string;
  requester: string;
  title: string;
  /** Amount or size, shown on the right. */
  meta?: string;
  time?: string;
}

export interface ApprovalQueueWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  requests: readonly ApprovalRequest[];
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  heading?: string;
}

/** Pending requests with Approve and Reject. A decided row slides away and the count updates. The parent owns the real list. */
const ApprovalQueueWidget = React.forwardRef<HTMLDivElement, ApprovalQueueWidgetProps>(({ requests, onApprove, onReject, heading = "Needs approval", className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [gone, setGone] = React.useState<ReadonlySet<string>>(new Set());
  const live = requests.filter((r) => !gone.has(r.id));
  const decide = (id: string, fn?: (id: string) => void) => { setGone((s) => new Set(s).add(id)); fn?.(id); };
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-between border-b border-border px-3 py-2"><p className="text-sm font-medium text-foreground">{heading}</p><p aria-live="polite" className="text-xs tabular-nums text-muted-foreground">{live.length} pending</p></div>
      <ul>
        <AnimatePresence initial={false}>
          {live.map((r) => (
            <motion.li key={r.id} layout={!reduce} initial={false} exit={reduce ? { opacity: 0 } : { opacity: 0, x: 24, height: 0 }} transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }} className="flex items-center gap-3 overflow-hidden border-b border-border px-3 py-2 last:border-b-0">
              <Initials name={r.requester} size={32} />
              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-foreground">{r.title}</span><span className="block truncate text-xs text-muted-foreground">{r.requester}{r.time ? ` · ${r.time}` : ""}{r.meta ? ` · ${r.meta}` : ""}</span></span>
              <button type="button" aria-label={`Reject ${r.title}`} onClick={() => decide(r.id, onReject)} className="h-9 rounded-md border border-border px-2.5 text-xs text-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Reject</button>
              <button type="button" aria-label={`Approve ${r.title}`} onClick={() => decide(r.id, onApprove)} className="h-9 rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background">Approve</button>
            </motion.li>
          ))}
        </AnimatePresence>
        {live.length === 0 && <li className="p-6 text-center text-sm text-muted-foreground">All caught up</li>}
      </ul>
    </div>
  );
});
ApprovalQueueWidget.displayName = "ApprovalQueueWidget";

export { ApprovalQueueWidget };
