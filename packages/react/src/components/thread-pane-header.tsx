import * as React from "react";
import { cn } from "../lib/utils";

export interface ThreadAction {
  id: string;
  label: string;
  onSelect?: () => void;
}
export interface ThreadLabel {
  id: string;
  label: string;
}
export interface ThreadPaneHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  subject: string;
  /** For example "Asha, Sam and 2 others". */
  participants?: string;
  messageCount?: number;
  labels?: ThreadLabel[];
  actions?: ThreadAction[];
  /** Shows a back button, for narrow layouts where the list and thread are separate screens. */
  onBack?: () => void;
}

/** Header over an open message thread: back button, subject, participants, labels and action buttons. */
const ThreadPaneHeader = React.forwardRef<HTMLElement, ThreadPaneHeaderProps>(
  ({ subject, participants, messageCount, labels, actions, onBack, className, ...props }, ref) => (
    <header ref={ref} className={cn("flex items-start gap-3 border-b border-border bg-card px-4 py-3 text-card-foreground", className)} {...props}>
      {onBack ? <button type="button" onClick={onBack} aria-label="Back to inbox" className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">‹</button> : null}
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-base font-semibold">{subject}</h2>
        <p className="truncate text-xs text-muted-foreground">{[participants, messageCount !== undefined ? `${messageCount} message${messageCount === 1 ? "" : "s"}` : null].filter(Boolean).join(" · ")}</p>
        {labels?.length ? <ul className="mt-1.5 flex flex-wrap gap-1">{labels.map((l) => <li key={l.id} className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{l.label}</li>)}</ul> : null}
      </div>
      {actions?.length ? <div className="flex shrink-0 gap-1">{actions.map((a) => <button key={a.id} type="button" onClick={a.onSelect} className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{a.label}</button>)}</div> : null}
    </header>
  )
);
ThreadPaneHeader.displayName = "ThreadPaneHeader";
export { ThreadPaneHeader };
