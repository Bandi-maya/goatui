"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ResumeTemplate { id: string; name: string; /** Thumbnail url. A line sketch shows when missing. */ src?: string }
export interface ResumeTemplatePickerProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  templates: ResumeTemplate[];
  value: string;
  onValueChange: (id: string) => void;
}

/** Template thumbnails as a radio group. Arrow keys move and select. */
export const ResumeTemplatePicker = React.forwardRef<HTMLDivElement, ResumeTemplatePickerProps>(({ templates, value, onValueChange, className, label, ...props }, ref) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const j = (i + d + templates.length) % templates.length;
    onValueChange(templates[j].id); refs.current[j]?.focus();
  };
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Template"} className={cn("grid w-full max-w-lg grid-cols-3 gap-3", className)} {...props}>
      {templates.map((t, i) => {
        const on = t.id === value;
        return (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => onValueChange(t.id)} onKeyDown={(e) => onKey(e, i)} className={cn("box-border grid min-w-0 appearance-none gap-1.5 rounded-xl border-2 bg-card p-2 text-left transition-transform active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary" : "border-border")}>
            <span className="grid aspect-[3/4] w-full place-items-start overflow-hidden rounded-md bg-muted">{t.src ? <img src={t.src} alt="" className="h-full w-full object-cover" /> : <span aria-hidden className="grid w-full gap-1.5 p-2"><span className="h-2 w-1/2 rounded bg-muted-foreground/60" /><span className="h-1 w-full rounded bg-muted-foreground/30" /><span className="h-1 w-5/6 rounded bg-muted-foreground/30" /><span className="mt-1 h-1.5 w-1/3 rounded bg-muted-foreground/50" /><span className="h-1 w-full rounded bg-muted-foreground/30" /><span className="h-1 w-4/5 rounded bg-muted-foreground/30" /></span>}</span>
            <span className="flex items-center justify-between gap-1 text-xs font-semibold text-foreground"><span className="truncate">{t.name}</span>{on && <span aria-hidden className="text-primary">{"\u2713"}</span>}</span>
          </button>
        );
      })}
    </div>
  );
});
ResumeTemplatePicker.displayName = "ResumeTemplatePicker";
