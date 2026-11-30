"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { IconPlus, useMotionOk, type FooterColumn } from "../lib/sections";
import { cn } from "../lib/utils";

export interface DisclosureFooterProps extends React.HTMLAttributes<HTMLElement> {
  "aria-label": string;
  brand?: string;
  tagline?: string;
  columns?: FooterColumn[];
  /** Container width in px at which groups stop collapsing. */
  breakpoint?: number;
  fine?: string;
}

/** Footer whose link groups collapse into disclosure buttons on narrow widths. */
const DisclosureFooter = React.forwardRef<HTMLElement, DisclosureFooterProps>(
  ({ className, "aria-label": ariaLabel, brand, tagline, columns = [], breakpoint = 640, fine, ...props }, ref) => {
    const ok = useMotionOk();
    const localRef = React.useRef<HTMLElement | null>(null);
    const [wide, setWide] = React.useState(false);
    const [open, setOpen] = React.useState<number | null>(0);
    const setRefs = (el: HTMLElement | null) => {
      localRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = el;
    };
    React.useEffect(() => {
      const el = localRef.current;
      if (!el) return;
      const measure = () => setWide(el.clientWidth >= breakpoint);
      measure();
      if (typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }, [breakpoint]);
    return (
      <section ref={setRefs} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          {(brand || tagline) && (
            <div className="mb-6">
              {brand && <p className="text-sm font-bold text-foreground">{brand}</p>}
              {tagline && <p className="mt-1 text-sm text-muted-foreground">{tagline}</p>}
            </div>
          )}
          <div className="grid gap-2 sm:grid-cols-4 sm:gap-6">
            {columns.map((c, i) => {
              const isOpen = wide || open === i;
              const listId = `dis-${i}`;
              return (
                <div key={c.heading}>
                  {wide ? (
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-foreground">{c.heading}</h3>
                  ) : (
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={listId}
                        onClick={() => setOpen(isOpen && open === i ? null : i)}
                        className="flex min-h-11 w-full items-center justify-between gap-2 text-left text-xs font-semibold uppercase tracking-wide text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {c.heading}
                        <IconPlus
                          size={16}
                          className="shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none"
                          style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                        />
                      </button>
                    </h3>
                  )}
                  <motion.ul
                    id={listId}
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={ok ? { type: "spring", stiffness: 170, damping: 22 } : { duration: 0 }}
                    style={{ overflow: "hidden" }}
                    aria-hidden={!isOpen}
                    className="sm:mt-3"
                  >
                    {c.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href ?? "#"}
                          tabIndex={isOpen ? 0 : -1}
                          className="inline-block rounded-sm py-1 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </motion.ul>
                </div>
              );
            })}
          </div>
          {fine && <p className="mt-8 text-xs tabular-nums text-muted-foreground">{fine}</p>}
        </div>
      </section>
    );
  }
);
DisclosureFooter.displayName = "DisclosureFooter";

export { DisclosureFooter };
