"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, headBase, useIds, useSingleOpen, useT, KitIcon } from "../lib/accordion-kit";

export interface DossierFile {
  value: string;
  title: string;
  /** Sub-items shown on the indented rail. */
  children: readonly { value: string; title: string; content: React.ReactNode }[];
}

export interface DossierAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  files: readonly DossierFile[];
  /** Controlled open file value. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}

/** Outer files open to reveal a nested sub-accordion on an indented rail. */
const DossierAccordion = React.forwardRef<HTMLDivElement, DossierAccordionProps>(
  ({ files, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const outer = useSingleOpen({ value, defaultValue, onValueChange });
    const [sub, setSub] = React.useState<string | null>(null);
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        {files.map((f) => {
          const open = outer.isOpen(f.value);
          return (
            <div key={f.value} className="border-b border-border last:border-b-0">
              <h3>
                <button
                  type="button"
                  id={ids.h(f.value)}
                  aria-expanded={open}
                  aria-controls={ids.p(f.value)}
                  onClick={() => {
                    outer.toggle(f.value);
                    setSub(null);
                  }}
                  className={cn(headBase, "px-4")}
                >
                  <KitIcon name="folder" className="text-primary" />
                  <span className="flex-1">{f.title}</span>
                  <span className="text-xs text-muted-foreground">{f.children.length} {f.children.length === 1 ? "file" : "files"}</span>
                  <motion.span animate={{ rotate: open ? 0 : -90 }} transition={t(SPRING_SNAP)} className="text-muted-foreground">
                    <KitIcon name="chevron" />
                  </motion.span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(f.value)} labelledBy={ids.h(f.value)}>
                <div className="ml-6 border-l border-border pb-2 pl-3">
                  {f.children.map((c) => {
                    const k = `${f.value}:${c.value}`;
                    const sOpen = sub === k;
                    return (
                      <div key={k}>
                        <h4>
                          <button type="button" id={ids.h(k)} aria-expanded={sOpen} aria-controls={ids.p(k)} onClick={() => setSub(sOpen ? null : k)} className={cn(headBase, "text-[13px]")}>
                            <motion.span animate={{ scale: sOpen ? 1.5 : 1 }} transition={t(SPRING_SNAP)} className="h-1.5 w-1.5 rounded-full bg-primary" />
                            {c.title}
                          </button>
                        </h4>
                        <Reveal open={sOpen} id={ids.p(k)} labelledBy={ids.h(k)}>
                          <p className="pb-2 pl-4 text-[13px] leading-relaxed text-muted-foreground">{c.content}</p>
                        </Reveal>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
DossierAccordion.displayName = "DossierAccordion";

export { DossierAccordion };
