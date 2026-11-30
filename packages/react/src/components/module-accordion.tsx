"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconChevronDown } from "../lib/sections";

export interface ModuleLesson {
  id: string;
  title: string;
  /** e.g. "8 min". */
  meta?: string;
  complete?: boolean;
}

export interface ModuleAccordionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title: string;
  /** e.g. "Module 2". */
  eyebrow?: string;
  lessons: ModuleLesson[];
  /** Locks the module: header shows a padlock, lessons stay hidden. */
  locked?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onLessonSelect?: (id: string) => void;
}

const IconLock = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

/** Module accordion: lesson list with completion ticks, or a locked state. */
const ModuleAccordion = React.forwardRef<HTMLElement, ModuleAccordionProps>(
  ({ className, "aria-label": ariaLabel, title, eyebrow, lessons, locked = false, open, defaultOpen = false, onOpenChange, onLessonSelect, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = !locked && (open ?? inner);
    const uid = React.useId();
    const doneCount = lessons.filter((l) => l.complete).length;
    const flip = () => {
      if (locked) return;
      if (open === undefined) setInner(!isOpen);
      onOpenChange?.(!isOpen);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        <div className="mx-auto max-w-2xl px-4 py-2 sm:px-6">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={uid}
            aria-disabled={locked}
            onClick={flip}
            className={cn(
              "flex min-h-11 w-full items-center gap-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              locked && "cursor-not-allowed opacity-70"
            )}
          >
            <div className="min-w-0 flex-1">
              {eyebrow && <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{eyebrow}</p>}
              <p className="truncate text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs tabular-nums text-muted-foreground">
                {locked ? "Complete the previous module to unlock" : `${doneCount} of ${lessons.length} lessons done`}
              </p>
            </div>
            {locked ? (
              <span aria-hidden className="inline-flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <IconLock />
              </span>
            ) : (
              <IconChevronDown size={16} className={cn("shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none", isOpen && "rotate-180")} />
            )}
          </button>
          {isOpen && (
            <ul id={uid} className="space-y-1 pb-3">
              {lessons.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => onLessonSelect?.(l.id)}
                    className="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "inline-flex size-5 shrink-0 items-center justify-center rounded-full border",
                        l.complete ? "border-success bg-success text-success-foreground" : "border-border text-transparent"
                      )}
                    >
                      <IconCheck size={12} />
                    </span>
                    <span className={cn("min-w-0 flex-1 truncate text-sm", l.complete ? "text-muted-foreground" : "text-foreground")}>{l.title}</span>
                    {l.meta && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{l.meta}</span>}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    );
  }
);
ModuleAccordion.displayName = "ModuleAccordion";

export { ModuleAccordion };
