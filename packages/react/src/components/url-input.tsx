"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface UrlInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called on blur with a normalized URL (https added) or null if the text is not a valid web address. */
  onCommit?: (url: string | null) => void;
  /** Prefix shown in front of the field. */
  prefix?: string;
}

/** Returns a normalized https URL for loose input like "goatui.dev/docs", or null if it is not valid. */
export function normalizeUrl(raw: string): string | null {
  const t = raw.trim();
  if (!t) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`);
    return u.hostname.includes(".") ? u.toString() : null;
  } catch {
    return null;
  }
}

/** Web address field. Accepts loose input, validates on blur and marks bad addresses invalid. */
const UrlInput = React.forwardRef<HTMLInputElement, UrlInputProps>(({ value, defaultValue = "", onValueChange, onCommit, prefix = "https://", className, onBlur, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const [bad, setBad] = React.useState(false);
  const v = value ?? inner;
  return (
    <div className={cn("flex w-full max-w-sm overflow-hidden rounded-xl border bg-background", bad ? "border-destructive" : "border-input", className)}>
      <span aria-hidden className="grid place-items-center border-r border-input bg-muted px-3 text-sm text-muted-foreground">
        {prefix}
      </span>
      <input
        ref={ref}
        type="text"
        inputMode="url"
        autoCapitalize="none"
        spellCheck={false}
        aria-invalid={bad || undefined}
        value={v}
        onChange={(e) => {
          const t = e.target.value.replace(/^https?:\/\//i, "");
          if (value === undefined) setInner(t);
          setBad(false);
          onValueChange?.(t);
        }}
        onBlur={(e) => {
          onBlur?.(e);
          if (!v.trim()) return setBad(false);
          const u = normalizeUrl(v);
          setBad(u === null);
          onCommit?.(u);
        }}
        className="h-11 min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        {...props}
      />
    </div>
  );
});
UrlInput.displayName = "UrlInput";
export { UrlInput };
