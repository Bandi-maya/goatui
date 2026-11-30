"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface ContextSection {
  id: string;
  title: string;
  content: React.ReactNode;
  /** Small count or text at the right of the title. */
  meta?: React.ReactNode;
}

export interface ContextInfoPanelProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  sections: ContextSection[];
  /** Ids open at the start. */
  defaultOpen?: string[];
  open?: string[];
  onOpenChange?: (ids: string[]) => void;
  actions?: React.ReactNode;
}

/** Side panel about the current item: a header and collapsible sections. Several sections can be open at once. */
const ContextInfoPanel = React.forwardRef<HTMLElement, ContextInfoPanelProps>(
  ({ title, subtitle, sections, defaultOpen, open, onOpenChange, actions, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<string[]>(defaultOpen ?? sections.slice(0, 1).map((s) => s.id));
    const ids = open ?? inner;
    const toggle = (id: string) => { const n = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]; setInner(n); onOpenChange?.(n); };
    return (
      <aside ref={ref} aria-label="Context" className={cn("flex w-72 flex-col rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        <header className="flex items-start justify-between gap-2 border-b border-border p-4">
          <div className="min-w-0"><h2 className="truncate text-sm font-semibold">{title}</h2>{subtitle ? <p className="truncate text-xs text-muted-foreground">{subtitle}</p> : null}</div>
          {actions}
        </header>
        {sections.map((s) => {
          const isOpen = ids.includes(s.id);
          return (
            <section key={s.id} className="border-b border-border last:border-b-0">
              <h3>
                <button type="button" id={`ctx-h-${s.id}`} aria-expanded={isOpen} aria-controls={`ctx-p-${s.id}`} onClick={() => toggle(s.id)} className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                  <span>{s.title}</span>
                  <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">{s.meta}<span aria-hidden>{isOpen ? "−" : "+"}</span></span>
                </button>
              </h3>
              <div id={`ctx-p-${s.id}`} role="region" aria-labelledby={`ctx-h-${s.id}`} hidden={!isOpen} className="px-4 pb-3 text-sm text-muted-foreground">{s.content}</div>
            </section>
          );
        })}
      </aside>
    );
  }
);
ContextInfoPanel.displayName = "ContextInfoPanel";
export { ContextInfoPanel };
