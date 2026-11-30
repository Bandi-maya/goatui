"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, pillButton, useControllable } from "../lib/dev-utils";

export interface SdkInstallTab {
  id: string;
  label: string;
  command: string;
}

export interface SdkInstallTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue" | "onCopy"> {
  tabs: readonly SdkInstallTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  onCopy?: (command: string) => void;
}

/** Install commands per language. Tabs use arrow keys. Copy writes to the clipboard when it is available. */
const SdkInstallTabs = React.forwardRef<HTMLDivElement, SdkInstallTabsProps>(({ tabs, value, defaultValue, onValueChange, onCopy, className, ...props }, ref) => {
  const [id, setId] = useControllable(value, defaultValue ?? tabs[0]?.id ?? "", onValueChange);
  const [copied, setCopied] = React.useState(false);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const base = React.useId();
  const cur = Math.max(0, tabs.findIndex((t) => t.id === id));
  const tab = tabs[cur];
  const move = (to: number) => { const i = (to + tabs.length) % tabs.length; setId(tabs[i].id); setCopied(false); refs.current[i]?.focus(); };
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[520px] p-0", className)} {...props}>
      <div role="tablist" aria-label="SDK" className="flex gap-1 border-b border-border p-2">
        {tabs.map((t, i) => (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} id={`${base}-t-${t.id}`} type="button" role="tab" aria-selected={i === cur} aria-controls={`${base}-p`} tabIndex={i === cur ? 0 : -1} onClick={() => { setId(t.id); setCopied(false); }}
            onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); move(i + 1); } else if (e.key === "ArrowLeft") { e.preventDefault(); move(i - 1); } else if (e.key === "Home") { e.preventDefault(); move(0); } else if (e.key === "End") { e.preventDefault(); move(tabs.length - 1); } }}
            className={cn("min-h-11 rounded-full px-4 text-sm font-semibold", i === cur ? "bg-primary text-primary-foreground" : "text-secondary-foreground", focusRing)}>{t.label}</button>
        ))}
      </div>
      {tab ? (
        <div id={`${base}-p`} role="tabpanel" aria-labelledby={`${base}-t-${tab.id}`} className="flex items-center gap-3 p-3">
          <pre className="min-w-0 flex-1 overflow-x-auto rounded-xl bg-secondary p-3 font-mono text-xs text-secondary-foreground"><code>{tab.command}</code></pre>
          <button type="button" onClick={() => { void navigator.clipboard?.writeText(tab.command)?.then(() => setCopied(true)); onCopy?.(tab.command); }} className={cn(pillButton, "bg-secondary text-secondary-foreground")}>{copied ? "Copied" : "Copy"}</button>
        </div>
      ) : null}
    </div>
  );
});
SdkInstallTabs.displayName = "SdkInstallTabs";

export { SdkInstallTabs };
