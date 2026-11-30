"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import { CheckIcon } from "./trust-icons";

export interface FeedbackPopoverProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  /** Text on the trigger. */
  label?: string;
  categories?: string[];
  onSend?: (value: { category: string; message: string }) => void;
}

/** A small feedback button that opens a popover with category chips and a message box. Escape or a press outside closes it, and focus goes back to the button. */
const FeedbackPopover = React.forwardRef<HTMLDivElement, FeedbackPopoverProps>(({ label = "Feedback", categories = ["Idea", "Problem", "Praise"], onSend, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const [cat, setCat] = React.useState(categories[0]);
  const [msg, setMsg] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const btn = React.useRef<HTMLButtonElement>(null);
  const id = React.useId();
  const close = React.useCallback(() => setOpen(false), []);
  useOutsidePress(root, open, close);
  const toggle = () => { if (open) close(); else { setSent(false); setOpen(true); } };
  return (
    <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative inline-block max-w-full", className)} onKeyDown={(e) => { if (e.key === "Escape" && open) { close(); btn.current?.focus(); } }} {...props}>
      <button ref={btn} type="button" aria-expanded={open} aria-haspopup="dialog" aria-controls={id} onClick={toggle} className="inline-flex h-11 items-center rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">{label}</button>
      {open && (
        <div id={id} role="dialog" aria-label={label} className="absolute left-0 top-full z-10 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card p-3 shadow-lg">
          {sent ? <p role="status" className="m-0 flex items-center gap-2 py-2 text-sm font-medium text-foreground"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-3.5 w-3.5" /></span>Thanks, we got it.</p> : (
            <form noValidate onSubmit={(e) => { e.preventDefault(); if (!msg.trim()) return; setSent(true); onSend?.({ category: cat, message: msg.trim() }); setMsg(""); }}>
              <div role="radiogroup" aria-label="Type of feedback" className="flex flex-wrap gap-1.5">
                {categories.map((c) => <button key={c} type="button" role="radio" aria-checked={cat === c} onClick={() => setCat(c)} className={cn("inline-flex h-9 items-center rounded-full border px-3 text-xs font-medium transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", cat === c ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground")}>{c}</button>)}
              </div>
              <label className="sr-only" htmlFor={id + "m"}>Message</label>
              <textarea id={id + "m"} autoFocus rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Tell us more" className="mt-2 block w-full min-w-0 resize-none rounded-2xl border border-border bg-background p-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              <button type="submit" disabled={!msg.trim()} className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50">Send</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
});
FeedbackPopover.displayName = "FeedbackPopover";
export { FeedbackPopover };
