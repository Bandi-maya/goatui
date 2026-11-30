"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ResumeSkill { id: string; name: string; /** 1 to 5. */ level: number }
export interface SkillTagInputProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  skills: ResumeSkill[];
  input: string;
  onInputChange: (value: string) => void;
  onAdd: (name: string) => void;
  onRemove: (id: string) => void;
  onLevelChange?: (id: string, level: number) => void;
}

/** Skill list with level dots and an input. Level is also spoken as "3 of 5". */
export const SkillTagInput = React.forwardRef<HTMLDivElement, SkillTagInputProps>(({ skills, input, onInputChange, onAdd, onRemove, onLevelChange, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border grid w-full max-w-lg gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <ul aria-label={label ?? "Skills"} className="m-0 flex list-none flex-wrap gap-2 p-0">
      {skills.map((s) => (
        <li key={s.id} className="inline-flex items-center gap-2 rounded-full bg-muted py-1 pl-3 pr-1 text-xs font-semibold text-foreground">
          <span>{s.name}</span>
          <span role="group" aria-label={`${s.name} level, ${s.level} of 5`} className="flex gap-0.5">{[1, 2, 3, 4, 5].map((n) => onLevelChange ? <button key={n} type="button" aria-label={`Set ${s.name} level to ${n}`} aria-pressed={n <= s.level} onClick={() => onLevelChange(s.id, n)} className="grid h-4 w-4 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className={cn("h-2 w-2 rounded-full", n <= s.level ? "bg-primary" : "bg-border")} /></button> : <span key={n} aria-hidden className={cn("h-2 w-2 rounded-full", n <= s.level ? "bg-primary" : "bg-border")} />)}</span>
          <button type="button" onClick={() => onRemove(s.id)} aria-label={`Remove ${s.name}`} className="grid h-6 w-6 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground hover:bg-background/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u00D7"}</button>
        </li>
      ))}
    </ul>
    <input value={input} onChange={(e) => onInputChange(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && input.trim()) { e.preventDefault(); onAdd(input.trim()); } }} aria-label="Add a skill" placeholder="Add a skill and press Enter" className="box-border h-9 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
  </div>
));
SkillTagInput.displayName = "SkillTagInput";
