"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type SubmitState = "queued" | "sending" | "sent" | "accepted" | "failed";
export interface SubmitStatusRowProps extends Base {
  /** What was submitted, for example "Heron sighting". */
  title: string;
  /** Project name. */
  project?: string;
  state: SubmitState;
  onRetry?: () => void;
}

const STATE_WORD: Record<SubmitState, string> = { queued: "Queued", sending: "Sending", sent: "Sent", accepted: "Accepted", failed: "Failed" };

/** Citizen science submission with a status word. The app sends and updates the state. */
export const SubmitStatusRow = React.forwardRef<HTMLDivElement, SubmitStatusRowProps>(({ title, project, state, onRetry, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? title}</p>{project && <p className="m-0 truncate text-xs text-muted-foreground">{project}</p>}</div>
    <span role="status" className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", state === "accepted" ? "bg-success/15" : state === "failed" ? "bg-destructive/15" : "bg-muted")}>{STATE_WORD[state]}</span>
    {state === "failed" && onRetry && <button type="button" onClick={onRetry} aria-label={`Retry ${title}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Retry</button>}
  </div>
));
SubmitStatusRow.displayName = "SubmitStatusRow";
