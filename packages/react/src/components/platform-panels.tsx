"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface PlatformPanel { id: string; label: string; content: React.ReactNode }
export interface PlatformPanelsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  panels: PlatformPanel[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Switch a docs section between operating systems or languages. Rounded tabs with arrow key movement, and only the chosen panel is in the page. */
const PlatformPanels = React.forwardRef<HTMLDivElement, PlatformPanelsProps>(({ panels, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable<string>(value, defaultValue ?? panels[0]?.id ?? "", onValueChange);
  const id = React.useId();
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const key = (e: React.KeyboardEvent, i: number) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + panels.length) % panels.length; setV(panels[n].id); tabs.current[n]?.focus(); };
  const cur = panels.find((p) => p.id === v) ?? panels[0];
  return (
    <div ref={ref} className={cn("w-[40rem] max-w-full", className)} {...props}>
      <div role="tablist" aria-label="Platform" className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-card p-1">
        {panels.map((p, i) => <button key={p.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={id + p.id} aria-selected={p.id === cur?.id} aria-controls={id + "p"} tabIndex={p.id === cur?.id ? 0 : -1} onKeyDown={(e) => key(e, i)} onClick={() => setV(p.id)} className={cn("inline-flex h-11 shrink-0 items-center rounded-full px-5 text-sm font-medium transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", p.id === cur?.id ? "bg-primary text-primary-foreground" : "text-foreground [@media(hover:hover)]:hover:bg-muted")}>{p.label}</button>)}
      </div>
      {cur && <div id={id + "p"} role="tabpanel" aria-labelledby={id + cur.id} tabIndex={0} className="mt-3 rounded-2xl text-sm leading-relaxed text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{cur.content}</div>}
    </div>
  );
});
PlatformPanels.displayName = "PlatformPanels";
export { PlatformPanels };
