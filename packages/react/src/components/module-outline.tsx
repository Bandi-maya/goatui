"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronDownIcon, CheckIcon } from "../lib/icons";

export interface OutlineLesson { id: string; title: string; minutes?: number }
export interface OutlineModule { id: string; title: string; lessons: readonly OutlineLesson[] }

export interface ModuleOutlineProps extends React.HTMLAttributes<HTMLDivElement> {
  modules: readonly OutlineModule[];
  /** Ids of finished lessons. */
  done?: readonly string[];
  /** Id of the lesson being viewed. */
  currentId?: string;
  onLessonSelect?: (id: string) => void;
}

/** Course sidebar. Modules fold, each shows lessons done out of total, and the current lesson is marked. The module with the current lesson starts open. */
const ModuleOutline = React.forwardRef<HTMLDivElement, ModuleOutlineProps>(({ modules, done = [], currentId, onLessonSelect, className, ...props }, ref) => {
  const start = modules.find((m) => m.lessons.some((l) => l.id === currentId))?.id ?? modules[0]?.id;
  const [open, setOpen] = React.useState<ReadonlySet<string>>(new Set(start ? [start] : []));
  const toggle = (id: string) => setOpen((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      {modules.map((m) => {
        const n = m.lessons.filter((l) => done.includes(l.id)).length, isOpen = open.has(m.id);
        return (
          <section key={m.id} className="border-b border-border last:border-b-0">
            <h3><button type="button" aria-expanded={isOpen} onClick={() => toggle(m.id)} className="flex min-h-12 w-full items-center gap-2 px-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"><span className="flex-1 text-sm font-medium text-foreground">{m.title}</span><span className="text-xs tabular-nums text-muted-foreground">{n}/{m.lessons.length}</span><ChevronDownIcon className={cn("h-4 w-4 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")} /></button></h3>
            {isOpen && (
              <ul className="pb-1">
                {m.lessons.map((l) => {
                  const on = done.includes(l.id), cur = l.id === currentId;
                  return <li key={l.id}><button type="button" aria-current={cur ? "true" : undefined} onClick={() => onLessonSelect?.(l.id)} className={cn("flex min-h-10 w-full items-center gap-2 px-3 pl-5 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", cur ? "bg-muted font-medium text-foreground" : "text-foreground hover:bg-muted/50")}><span aria-hidden className={cn("flex h-4 w-4 items-center justify-center rounded-full border", on ? "border-primary bg-primary text-primary-foreground" : "border-border")}>{on && <CheckIcon className="h-3 w-3" />}</span><span className="flex-1">{l.title}</span>{l.minutes != null && <span className="text-xs tabular-nums text-muted-foreground">{l.minutes}m</span>}{on && <span className="sr-only">Completed</span>}</button></li>;
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
});
ModuleOutline.displayName = "ModuleOutline";

export { ModuleOutline };
