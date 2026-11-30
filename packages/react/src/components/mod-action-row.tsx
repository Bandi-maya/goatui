"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ModAction { id: string; label: string; destructive?: boolean; disabled?: boolean }

export interface ModActionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** What is being moderated, for example Question by Ana. */
  target: string;
  /** Short state text, for example 3 flags. */
  status?: string;
  actions: readonly ModAction[];
  onAction?: (id: string) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A row for a post under moderation with a Moderate menu button. The menu uses arrow keys, Escape closes it and returns focus, and destructive items carry the word Destructive and a bar, not only colour. */
const ModActionRow = React.forwardRef<HTMLDivElement, ModActionRowProps>(({ target, status, actions, onAction, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false), btn = React.useRef<HTMLButtonElement>(null), items = React.useRef<(HTMLButtonElement | null)[]>([]), id = React.useId();
  const close = (back = true) => { setOpen(false); if (back) btn.current?.focus(); };
  React.useEffect(() => { if (open) items.current.find((x) => x && !x.disabled)?.focus(); }, [open]);
  const move = (from: number, step: number) => { const n = actions.length; for (let k = 1; k <= n; k++) { const el = items.current[(from + step * k + n * k) % n]; if (el && !el.disabled) { el.focus(); return; } } };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); move(i, 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(i, -1); }
    else if (e.key === "Tab") close(false);
  };
  return (
    <div ref={ref} className={cn("relative flex w-full max-w-xl items-center gap-3 rounded-md border border-border bg-card px-3 py-2", className)} {...props}>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{target}</p>{status && <p className="text-xs text-muted-foreground">{status}</p>}</div>
      <button ref={btn} type="button" aria-haspopup="menu" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className={cn("flex min-h-10 items-center gap-1.5 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", focus)}>
        Moderate
        <svg viewBox="0 0 20 20" aria-hidden className={cn("h-4 w-4 transition-transform duration-150 motion-reduce:transition-none", open && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8l5 5 5-5" /></svg>
      </button>
      {open && (
        <ul id={id} role="menu" aria-label={`Actions for ${target}`} className="absolute right-3 top-full z-10 mt-1 w-52 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md">
          {actions.map((a, i) => (
            <li key={a.id} role="none">
              <button ref={(el) => { items.current[i] = el; }} type="button" role="menuitem" disabled={a.disabled} onKeyDown={(e) => onKey(e, i)} onClick={() => { close(); onAction?.(a.id); }} className={cn("flex min-h-9 w-full items-center gap-2 rounded-md border-l-4 px-2 text-left text-sm disabled:opacity-50", a.destructive ? "border-foreground font-semibold" : "border-transparent", "hover:bg-muted", focus)}>
                {a.label}{a.destructive && <span className="ml-auto text-xs font-normal text-muted-foreground">Destructive</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
ModActionRow.displayName = "ModActionRow";

export { ModActionRow };
