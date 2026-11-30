"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronRightIcon } from "../lib/nav-icons";
import { useControllable } from "../lib/use-controllable";

export interface CrumbSibling { id: string; label: string }
export interface CrumbSiblingsItem { id: string; label: string; /** Other pages at this level. When present, the crumb opens a list to switch to one. */ siblings?: CrumbSibling[] }

export interface CrumbSiblingsProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  items: CrumbSiblingsItem[];
  /** Called with the crumb id and the chosen sibling id. */
  onNavigate?: (crumbId: string, pageId: string) => void;
}

/** A breadcrumb where any level can open a small list of its siblings, so you can switch sideways without going up first. Escape closes. */
const CrumbSiblings = React.forwardRef<HTMLElement, CrumbSiblingsProps>(({ items, onNavigate, className, ...props }, ref) => {
  const [open, setOpen] = useControllable<string | null>(undefined, null);
  const root = React.useRef<HTMLElement | null>(null);
  React.useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("mousedown", down);
    return () => document.removeEventListener("mousedown", down);
  }, [open, setOpen]);
  const chip = "inline-flex h-11 items-center rounded-full px-3 text-sm transition-[color,background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <nav ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} aria-label="Breadcrumb" className={cn("max-w-full", className)} onKeyDown={(e) => { if (e.key === "Escape") setOpen(null); }} {...props}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-0.5 p-0">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.id} className="relative flex items-center gap-0.5">
              <button type="button" aria-current={last ? "page" : undefined} aria-haspopup={it.siblings ? "listbox" : undefined} aria-expanded={it.siblings ? open === it.id : undefined} onClick={() => (it.siblings ? setOpen(open === it.id ? null : it.id) : onNavigate?.(it.id, it.id))} className={cn(chip, last ? "font-medium text-foreground" : "text-muted-foreground")}>{it.label}</button>
              {!last && <ChevronRightIcon className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />}
              {open === it.id && it.siblings && (
                <ul role="listbox" aria-label={it.label + " siblings"} className="absolute left-0 top-full z-10 m-0 mt-1 min-w-40 list-none rounded-2xl border border-border bg-card p-1 shadow-lg">
                  {it.siblings.map((s) => (
                    <li key={s.id} role="option" aria-selected={s.id === it.id}>
                      <button type="button" onClick={() => { onNavigate?.(it.id, s.id); setOpen(null); }} className={cn("flex h-11 w-full items-center rounded-full px-3 text-left text-sm [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", s.id === it.id && "bg-muted font-medium")}>{s.label}</button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});
CrumbSiblings.displayName = "CrumbSiblings";

export { CrumbSiblings };
