"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import { stateLabel, stateTone, type IssueState } from "./issue-bits";

export interface StatusTransitionMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: IssueState;
  defaultValue?: IssueState;
  onValueChange?: (state: IssueState) => void;
  /** Allowed next states for each state. Defaults to a simple flow. */
  transitions?: Partial<Record<IssueState, IssueState[]>>;
}

const flow: Record<IssueState, IssueState[]> = { todo: ["doing", "blocked"], doing: ["review", "blocked", "todo"], review: ["done", "doing"], done: ["doing"], blocked: ["todo", "doing"] };

/** A status button that lists only the states the workflow allows next. Pick one to move, arrow keys move through the list, Escape closes. */
const StatusTransitionMenu = React.forwardRef<HTMLDivElement, StatusTransitionMenuProps>(({ value, defaultValue = "todo", onValueChange, transitions = flow, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<IssueState>(defaultValue);
  const v = value ?? inner;
  const [open, setOpen] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const btn = React.useRef<HTMLButtonElement>(null);
  const items = React.useRef<(HTMLButtonElement | null)[]>([]);
  const id = React.useId();
  const close = React.useCallback(() => setOpen(false), []);
  useOutsidePress(root, open, close);
  const next = transitions[v] ?? [];
  React.useEffect(() => { if (open) items.current[0]?.focus(); }, [open]);
  const pick = (s: IssueState) => { if (value === undefined) setInner(s); onValueChange?.(s); close(); btn.current?.focus(); };
  const key = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (d) { e.preventDefault(); items.current[(i + d + next.length) % next.length]?.focus(); }
    else if (e.key === "Escape") { close(); btn.current?.focus(); }
  };
  return (
    <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative inline-block max-w-full", className)} {...props}>
      <button ref={btn} type="button" aria-haspopup="menu" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">
        <span aria-hidden className={cn("h-2.5 w-2.5 rounded-full", stateTone[v])} />{stateLabel[v]}
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 6l4 4 4-4" /></svg>
      </button>
      {open && (
        <div id={id} role="menu" aria-label="Move to" className="absolute left-0 top-full z-10 mt-2 w-52 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card p-1 shadow-lg">
          {next.length === 0 && <p className="m-0 px-3 py-2 text-sm text-muted-foreground">No next states.</p>}
          {next.map((s, i) => <button key={s} ref={(el) => { items.current[i] = el; }} type="button" role="menuitem" onKeyDown={(e) => key(e, i)} onClick={() => pick(s)} className="flex h-11 w-full items-center gap-2 rounded-full px-3 text-left text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted"><span aria-hidden className={cn("h-2.5 w-2.5 rounded-full", stateTone[s])} />{stateLabel[s]}</button>)}
        </div>
      )}
    </div>
  );
});
StatusTransitionMenu.displayName = "StatusTransitionMenu";
export { StatusTransitionMenu };
