"use client";

import * as React from "react";
import { CopyButton } from "../lib/dev-kit";
import { ChoiceGroup } from "../lib/theme-kit";
import { cn } from "../lib/utils";

export interface CommandVariant {
  id: string;
  /** Tab label, for example "macOS" or "npm". */
  label: string;
  command: string;
}

export interface CommandSnippetProps {
  variants: readonly CommandVariant[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Group label for the switch. Default "Platform". */
  label?: string;
  className?: string;
}

/** One command with a switch for OS or package manager. Copy takes the command that is showing. */
function CommandSnippet({ variants, value, defaultValue, onValueChange, label = "Platform", className }: CommandSnippetProps) {
  const [inner, setInner] = React.useState(defaultValue ?? variants[0]?.id);
  const cur = value ?? inner;
  const v = variants.find((x) => x.id === cur) ?? variants[0];
  return (
    <div className={cn("max-w-xl space-y-2", className)}>
      <ChoiceGroup label={label} value={v?.id ?? ""} options={variants.map((x) => ({ value: x.id, label: x.label }))} onChange={(id) => { if (value === undefined) setInner(id); onValueChange?.(id); }} />
      {v && (
        <div className="flex items-center gap-2 rounded-2xl border border-border bg-card pl-4 text-card-foreground">
          <code className="min-w-0 flex-1 overflow-x-auto py-3 font-mono text-sm whitespace-pre" aria-live="polite">{v.command}</code>
          <CopyButton text={v.command} label="Copy command" />
        </div>
      )}
    </div>
  );
}

export { CommandSnippet };
