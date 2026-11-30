"use client";

import * as React from "react";
import { MiniSwitch, primaryBtn, quietBtn } from "../lib/legal-kit";
import { card } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface ConsentCategory {
  id: string;
  label: string;
  description: string;
  /** Always on and cannot be switched off. */
  required?: boolean;
}

export interface PreferenceTogglePanelProps {
  categories: readonly ConsentCategory[];
  /** Initial choices by id. Required categories are always true. */
  defaultValue?: Record<string, boolean>;
  /** Called with all choices on Save. */
  onSave?: (choices: Record<string, boolean>) => void;
  className?: string;
}

/** Privacy preference panel: one switch per category, required ones locked on, Accept all, Reject optional and Save. */
function PreferenceTogglePanel({ categories, defaultValue = {}, onSave, className }: PreferenceTogglePanelProps) {
  const init = () => Object.fromEntries(categories.map((c) => [c.id, c.required ? true : !!defaultValue[c.id]]));
  const [v, setV] = React.useState<Record<string, boolean>>(init);
  const [saved, setSaved] = React.useState(false);
  const uid = React.useId();
  const all = (on: boolean) => { setV(Object.fromEntries(categories.map((c) => [c.id, c.required ? true : on]))); setSaved(false); };
  return (
    <section aria-label="Privacy preferences" className={cn(card, "w-full max-w-lg", className)}>
      <h3 className="text-base font-semibold">Your privacy choices</h3>
      <ul className="mt-2 divide-y divide-border">
        {categories.map((c) => (
          <li key={c.id} className="flex items-center justify-between gap-3 py-2">
            <div className="min-w-0"><p className="text-sm font-medium">{c.label}{c.required && <span className="ml-2 text-xs text-muted-foreground">Always on</span>}</p><p id={`${uid}-${c.id}`} className="text-xs text-muted-foreground">{c.description}</p></div>
            <MiniSwitch checked={v[c.id]} disabled={c.required} label={c.label} describedBy={`${uid}-${c.id}`} onChange={(on) => { setV({ ...v, [c.id]: on }); setSaved(false); }} />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-2"><button type="button" className={quietBtn} onClick={() => all(false)}>Reject optional</button><button type="button" className={quietBtn} onClick={() => all(true)}>Accept all</button><button type="button" className={primaryBtn} onClick={() => { onSave?.(v); setSaved(true); }}>Save choices</button></div>
      <p role="status" className="mt-2 text-sm text-success">{saved ? "Choices saved." : ""}</p>
    </section>
  );
}

export { PreferenceTogglePanel };
