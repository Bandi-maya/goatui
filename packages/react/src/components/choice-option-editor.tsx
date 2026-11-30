"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface ChoiceOption {
  id: string;
  label: string;
}
export interface ChoiceOptionEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  options: ChoiceOption[];
  onChange: (options: ChoiceOption[]) => void;
  /** Fewest options. Remove is disabled at this count. */
  minOptions?: number;
  maxOptions?: number;
  addLabel?: string;
  /** Marker drawn before each option. */
  marker?: "radio" | "checkbox";
}

const btn = "grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30 disabled:hover:bg-transparent";

/** Edit the options of a choice question: rename, move up or down, remove and add. Enter in a field adds a new option below it. */
const ChoiceOptionEditor = React.forwardRef<HTMLDivElement, ChoiceOptionEditorProps>(
  ({ options, onChange, minOptions = 1, maxOptions = 12, addLabel = "Add option", marker = "radio", className, ...props }, ref) => {
    const root = React.useRef<HTMLDivElement | null>(null);
    const focusId = React.useRef<string | null>(null);
    React.useEffect(() => {
      if (focusId.current) { root.current?.querySelector<HTMLInputElement>(`[data-id="${focusId.current}"]`)?.focus(); focusId.current = null; }
    });
    const nextId = () => `opt-${options.reduce((m, o) => Math.max(m, Number(o.id.replace(/\D/g, "")) || 0), 0) + 1}`;
    const add = (at: number) => {
      if (options.length >= maxOptions) return;
      const o = { id: nextId(), label: "" };
      focusId.current = o.id;
      onChange([...options.slice(0, at), o, ...options.slice(at)]);
    };
    const move = (i: number, d: number) => {
      const j = i + d;
      if (j < 0 || j >= options.length) return;
      const next = [...options];
      [next[i], next[j]] = [next[j], next[i]];
      onChange(next);
    };
    return (
      <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("grid grid-cols-[minmax(0,1fr)] gap-1.5", className)} {...props}>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
          {options.map((o, i) => (
            <li key={o.id} className="flex items-center gap-1.5">
              <span aria-hidden className={cn("size-4 shrink-0 border border-border", marker === "radio" ? "rounded-full" : "rounded")} />
              <input data-id={o.id} value={o.label} aria-label={`Option ${i + 1}`} placeholder={`Option ${i + 1}`} onChange={(e) => onChange(options.map((x) => (x.id === o.id ? { ...x, label: e.target.value } : x)))}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(i + 1); } }}
                className="h-8 min-w-0 flex-1 rounded-md border border-border bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              <button type="button" className={btn} aria-label={`Move option ${i + 1} up`} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
              <button type="button" className={btn} aria-label={`Move option ${i + 1} down`} disabled={i === options.length - 1} onClick={() => move(i, 1)}>↓</button>
              <button type="button" className={btn} aria-label={`Remove option ${i + 1}`} disabled={options.length <= minOptions} onClick={() => onChange(options.filter((x) => x.id !== o.id))}>×</button>
            </li>
          ))}
        </ul>
        <button type="button" disabled={options.length >= maxOptions} onClick={() => add(options.length)} className="w-fit rounded-md px-2 py-1 text-sm text-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">+ {addLabel}</button>
      </div>
    );
  }
);
ChoiceOptionEditor.displayName = "ChoiceOptionEditor";
export { ChoiceOptionEditor };
