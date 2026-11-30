"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";
import { CodeBlock } from "./code-block";

export interface CodeTab {
  id: string;
  label: string;
  code: string;
  language?: string;
}

export interface TabbedCodeBlockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  tabs?: CodeTab[];
  activeId?: string;
  defaultActiveId?: string;
  onSelect?: (id: string) => void;
}

/** Tabbed code blocks (e.g. npm/pnpm/yarn install variants). */
export const TabbedCodeBlock = React.forwardRef<HTMLDivElement, TabbedCodeBlockProps>(function TabbedCodeBlock(
  { className, tabs = [], activeId, defaultActiveId, onSelect, ...props }, ref
) {
  const [active, setActive] = useControllable<string | undefined>(activeId, defaultActiveId ?? tabs[0]?.id, onSelect ? (v) => { if (v !== undefined) onSelect(v); } : undefined);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <div role="tablist" aria-label="Code variants" className="flex gap-1">
        {tabs.map((t) => {
          const on = t.id === (current?.id ?? active);
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(t.id)}
              className={cn(
                "min-h-8 rounded-t-lg border border-b-0 px-3 font-mono text-xs font-medium transition-colors",
                FOCUS_RING,
                on ? "border-border bg-muted/40 text-foreground" : "border-transparent text-muted-foreground hover:bg-muted/40 hover:text-foreground"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {current && (
        <div role="tabpanel">
          <CodeBlock code={current.code} language={current.language ?? current.label} className="rounded-tl-none" />
        </div>
      )}
    </div>
  );
});
