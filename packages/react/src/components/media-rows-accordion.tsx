"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, SPRING_LOOSE, headBase, useIds, useSingleOpen, useT, KitIcon, type SingleOpenProps } from "../lib/accordion-kit";

export interface MediaRowItem {
  value: string;
  title: string;
  /** Initials shown in the avatar stack. */
  people: readonly string[];
  /** Panel copy shown beside the thumbnail. */
  description: React.ReactNode;
}

export interface MediaRowsAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  items: readonly MediaRowItem[];
}

/** Avatar stacks that fan apart on open, with a thumbnail panel that scales in. */
const MediaRowsAccordion = React.forwardRef<HTMLDivElement, MediaRowsAccordionProps>(
  ({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        {items.map((r) => {
          const open = d.isOpen(r.value);
          return (
            <div key={r.value} className="border-b border-border last:border-b-0">
              <h3>
                <button type="button" id={ids.h(r.value)} aria-expanded={open} aria-controls={ids.p(r.value)} onClick={() => d.toggle(r.value)} className={cn(headBase, "px-4")}>
                  <span className="flex" aria-hidden="true">
                    {r.people.map((w, j) => (
                      <motion.span key={w + j} animate={{ x: open ? j * 4 : 0, scale: open ? 1.08 : 1 }} transition={t(SPRING_SNAP)} style={{ zIndex: r.people.length - j }} className="-ml-2 grid h-7 w-7 place-items-center rounded-full border-2 border-card bg-primary text-[10px] font-semibold text-primary-foreground first:ml-0">
                        {w}
                      </motion.span>
                    ))}
                  </span>
                  <span className="flex-1">{r.title}</span>
                  <motion.span animate={{ rotate: open ? 180 : 0 }} transition={t(SPRING_SNAP)} className="text-muted-foreground">
                    <KitIcon name="chevron" size={14} />
                  </motion.span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(r.value)} labelledBy={ids.h(r.value)}>
                <div className="flex items-start gap-3 px-4 pb-4">
                  <motion.span initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={t(SPRING_LOOSE)} className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                    <KitIcon name="image" size={20} />
                  </motion.span>
                  <p className="text-sm leading-relaxed text-muted-foreground">{r.description}</p>
                </div>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
MediaRowsAccordion.displayName = "MediaRowsAccordion";

export { MediaRowsAccordion };
