"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface InboxSwipeAction {
  id: string;
  label: string;
  tone?: "primary" | "success" | "warning" | "destructive";
  onSelect?: () => void;
}
export interface InboxMessageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  sender: string;
  subject: string;
  preview?: string;
  time?: string;
  unread?: boolean;
  /** Actions revealed by swiping right (shown on the left). */
  startActions?: InboxSwipeAction[];
  /** Actions revealed by swiping left (shown on the right). */
  endActions?: InboxSwipeAction[];
  onOpen?: () => void;
  /** Width of each revealed action in px. */
  actionWidth?: number;
}

const BG = { primary: "bg-primary text-primary-foreground", success: "bg-success text-primary-foreground", warning: "bg-warning text-foreground", destructive: "bg-destructive text-primary-foreground" } as const;

/** Message row with swipe actions. Drag sideways, or press the arrow keys on the row, to reveal action buttons. Revealed buttons are real buttons, and Escape closes them. */
const InboxMessageRow = React.forwardRef<HTMLDivElement, InboxMessageRowProps>(
  ({ sender, subject, preview, time, unread = false, startActions = [], endActions = [], onOpen, actionWidth = 76, className, ...props }, ref) => {
    const [open, setOpen] = React.useState<"start" | "end" | null>(null);
    const [drag, setDrag] = React.useState<number | null>(null);
    const origin = React.useRef<{ x: number; base: number } | null>(null);
    const moved = React.useRef(false);
    const maxStart = startActions.length * actionWidth;
    const maxEnd = endActions.length * actionWidth;
    const rest = open === "start" ? maxStart : open === "end" ? -maxEnd : 0;
    const offset = drag ?? rest;
    const down = (e: React.PointerEvent) => { origin.current = { x: e.clientX, base: rest }; moved.current = false; };
    const move = (e: React.PointerEvent) => {
      if (!origin.current) return;
      const dx = e.clientX - origin.current.x;
      if (Math.abs(dx) > 4) moved.current = true;
      setDrag(Math.min(maxStart, Math.max(-maxEnd, origin.current.base + dx)));
    };
    const up = () => {
      if (!origin.current) return;
      const v = drag ?? rest;
      origin.current = null;
      setDrag(null);
      setOpen(v > actionWidth / 2 && maxStart ? "start" : v < -actionWidth / 2 && maxEnd ? "end" : null);
    };
    const key = (e: React.KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.preventDefault(); if (open === "end") setOpen(null); else if (startActions.length) setOpen("start"); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); if (open === "start") setOpen(null); else if (endActions.length) setOpen("end"); }
      else if (e.key === "Escape" && open) { e.preventDefault(); setOpen(null); }
    };
    const run = (a: InboxSwipeAction) => { setOpen(null); a.onSelect?.(); };
    const btns = (list: InboxSwipeAction[], side: "start" | "end") => (
      <div className={cn("absolute inset-y-0 flex", side === "start" ? "left-0" : "right-0")} style={{ width: list.length * actionWidth, visibility: open === side || (drag !== null && (side === "start" ? drag > 0 : drag < 0)) ? "visible" : "hidden" }}>
        {list.map((a) => <button key={a.id} type="button" onClick={() => run(a)} className={cn("flex-1 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", BG[a.tone ?? "primary"])}>{a.label}</button>)}
      </div>
    );
    return (
      <div ref={ref} data-open={open ?? undefined} className={cn("relative overflow-hidden rounded-lg border border-border bg-card text-card-foreground", className)} {...props}>
        {btns(startActions, "start")}
        {btns(endActions, "end")}
        <div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} style={{ transform: `translateX(${offset}px)`, touchAction: "pan-y" }} className={cn("relative bg-card", drag === null && "transition-transform duration-200 motion-reduce:transition-none")}>
          <button type="button" data-unread={unread || undefined} onKeyDown={key} onClick={() => { if (moved.current) { moved.current = false; return; } if (open) setOpen(null); else onOpen?.(); }}
            className="flex w-full items-start gap-3 px-3 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
            <span className="mt-1.5 grid w-2 shrink-0">{unread ? <><span aria-hidden className="size-2 rounded-full bg-primary" /><span className="sr-only">Unread</span></> : null}</span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-3"><span className={cn("truncate text-sm", unread ? "font-semibold" : "font-medium")}>{sender}</span>{time ? <span className="shrink-0 text-xs text-muted-foreground">{time}</span> : null}</span>
              <span className={cn("block truncate text-sm", unread ? "text-foreground" : "text-muted-foreground")}>{subject}</span>
              {preview ? <span className="block truncate text-xs text-muted-foreground">{preview}</span> : null}
            </span>
          </button>
        </div>
      </div>
    );
  }
);
InboxMessageRow.displayName = "InboxMessageRow";
export { InboxMessageRow };
