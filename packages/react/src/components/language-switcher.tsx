"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface SdkSnippet { id: string; label: string; code: string }

export interface LanguageSwitcherProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  snippets: SdkSnippet[];
  /** Controlled language id. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** An SDK snippet switcher. Tabs are fully rounded with arrow-key roving focus; the code panel scrolls on its own and has a Copy action. */
const LanguageSwitcher = React.forwardRef<HTMLDivElement, LanguageSwitcherProps>(({ snippets, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable<string>(value, defaultValue ?? snippets[0]?.id ?? "", onValueChange);
  const [copied, setCopied] = React.useState(false);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const idx = Math.max(snippets.findIndex((s) => s.id === v), 0);
  const cur = snippets[idx];
  const key = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault();
    const n = (i + d + snippets.length) % snippets.length; setV(snippets[n].id); refs.current[n]?.focus();
  };
  return (
    <div ref={ref} className={cn("w-[38rem] max-w-full overflow-hidden rounded-2xl border border-border bg-[hsl(0_0%_5%)] text-[hsl(0_0%_92%)]", className)} {...props}>
      <div className="flex items-center gap-2 border-b border-[hsl(0_0%_16%)] p-1">
        <div role="tablist" aria-label="SDK language" className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {snippets.map((s, i) => <button key={s.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" aria-selected={s.id === cur?.id} tabIndex={s.id === cur?.id ? 0 : -1} onKeyDown={(e) => key(e, i)} onClick={() => setV(s.id)} className={cn("inline-flex h-11 shrink-0 items-center rounded-full px-4 text-xs font-medium active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", s.id === cur?.id ? "bg-[hsl(0_0%_92%)] text-[hsl(0_0%_6%)]" : "text-[hsl(0_0%_64%)] [@media(hover:hover)]:hover:bg-[hsl(0_0%_14%)]")}>{s.label}</button>)}
        </div>
        <button type="button" onClick={() => { navigator.clipboard?.writeText(cur?.code ?? ""); setCopied(true); setTimeout(() => setCopied(false), 1200); }} className="inline-flex h-11 shrink-0 items-center rounded-full px-4 text-xs font-medium text-[hsl(0_0%_80%)] active:scale-[0.97] [@media(hover:hover)]:hover:bg-[hsl(0_0%_14%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{copied ? "Copied" : "Copy"}</button>
      </div>
      <pre role="tabpanel" className="m-0 overflow-x-auto p-4 font-mono text-xs leading-5"><code>{cur?.code}</code></pre>
    </div>
  );
});
LanguageSwitcher.displayName = "LanguageSwitcher";

export { LanguageSwitcher };
