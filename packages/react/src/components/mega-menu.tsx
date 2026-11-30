"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Chevron } from "../lib/use-dismiss";

export interface MegaLink {
  label: string;
  href: string;
  description?: string;
}
export interface MegaSection {
  title: string;
  links: readonly MegaLink[];
}
export interface MegaItem {
  id: string;
  label: string;
  /** Plain link with no panel. */
  href?: string;
  sections?: readonly MegaSection[];
}

export interface MegaMenuProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  items: readonly MegaItem[];
  /** Milliseconds the pointer must rest before a panel opens or closes. */
  intentDelay?: number;
  label?: string;
}

/**
 * A nav bar whose items open a wide panel of grouped links. Hover opens with a short intent delay so
 * diagonal pointer moves do not flicker. Click, Enter, Space and Down also open. Escape closes.
 */
const MegaMenu = React.forwardRef<HTMLElement, MegaMenuProps>(({ items, intentDelay = 120, label = "Main", className, ...props }, ref) => {
  const [open, setOpen] = React.useState<string | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const uid = React.useId();
  const later = (v: string | null) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(v), intentDelay);
  };
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const cur = items.find((i) => i.id === open);
  return (
    <nav ref={ref} aria-label={label} className={cn("relative", className)} onMouseLeave={() => later(null)} onKeyDown={(e) => e.key === "Escape" && (clearTimeout(timer.current), setOpen(null))} {...props}>
      <ul className="flex gap-1">
        {items.map((it) => {
          const on = open === it.id;
          return (
            <li key={it.id}>
              {it.sections ? (
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`${uid}-${it.id}`}
                  onMouseEnter={() => later(it.id)}
                  onClick={() => (clearTimeout(timer.current), setOpen(on ? null : it.id))}
                  onKeyDown={(e) => e.key === "ArrowDown" && (e.preventDefault(), setOpen(it.id))}
                  className={cn("inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-lg px-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on && "bg-muted")}
                >
                  {it.label}
                  <Chevron size={12} />
                </button>
              ) : (
                <a href={it.href} onMouseEnter={() => later(null)} className="inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {it.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
      {cur?.sections && (
        <div id={`${uid}-${cur.id}`} onMouseEnter={() => clearTimeout(timer.current)} className="absolute left-0 top-full z-50 mt-2 grid w-max max-w-[min(48rem,calc(100vw-2rem))] grid-flow-col gap-8 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-xl">
          {cur.sections.map((s) => (
            <section key={s.title} aria-label={s.title} className="min-w-44">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{s.title}</h3>
              <ul className="space-y-1">
                {s.links.map((l) => (
                  <li key={l.href + l.label}>
                    <a href={l.href} className="block rounded-lg p-2 text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <span className="font-medium">{l.label}</span>
                      {l.description && <span className="block text-xs text-muted-foreground">{l.description}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </nav>
  );
});
MegaMenu.displayName = "MegaMenu";

export { MegaMenu };
