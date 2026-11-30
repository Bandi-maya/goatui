"use client";

import * as React from "react";
import { CodeBlock } from "./code-block";
import { cn } from "../lib/utils";

export interface CodeTab {
  id: string;
  label: string;
  code: string;
  language?: string;
}

export interface CodeTabsProps {
  tabs: readonly CodeTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  className?: string;
}

/** Tabbed code samples with a Copy button. Arrow keys, Home and End move between tabs. */
function CodeTabs({ tabs, value, defaultValue, onValueChange, className }: CodeTabsProps) {
  const [inner, setInner] = React.useState(defaultValue ?? tabs[0]?.id);
  const cur = value ?? inner;
  const uid = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (i: number) => {
    const n = (i + tabs.length) % tabs.length;
    if (value === undefined) setInner(tabs[n].id);
    onValueChange?.(tabs[n].id);
    refs.current[n]?.focus();
  };
  const t = tabs.find((x) => x.id === cur) ?? tabs[0];
  return (
    <div className={cn("w-full", className)}>
      <div role="tablist" aria-label="Code samples" className="flex gap-1 overflow-x-auto">
        {tabs.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => { refs.current[i] = el; }}
            id={`${uid}-${x.id}-t`}
            role="tab"
            type="button"
            aria-selected={x.id === t?.id}
            aria-controls={`${uid}-p`}
            tabIndex={x.id === t?.id ? 0 : -1}
            onClick={() => pick(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); pick(i + 1); }
              else if (e.key === "ArrowLeft") { e.preventDefault(); pick(i - 1); }
              else if (e.key === "Home") { e.preventDefault(); pick(0); }
              else if (e.key === "End") { e.preventDefault(); pick(tabs.length - 1); }
            }}
            className={cn("min-h-11 shrink-0 rounded-t-xl px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", x.id === t?.id ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground")}
          >
            {x.label}
          </button>
        ))}
      </div>
      {t && (
        <div role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-${t.id}-t`}>
          <CodeBlock code={t.code} language={t.language} className="rounded-tl-none" />
        </div>
      )}
    </div>
  );
}

export { CodeTabs };
