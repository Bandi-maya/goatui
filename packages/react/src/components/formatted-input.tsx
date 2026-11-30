"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FormattedInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange"> {
  /**
   * Pattern where "#" is a digit, "A" is a letter and every other character is a fixed separator.
   * Example: "###-##-####" or "AA## ####".
   */
  mask: string;
  /** Raw value without separators. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (raw: string, formatted: string) => void;
  hasError?: boolean;
}

/** Applies a mask to raw characters. Exported for reuse and tests. */
export function applyMask(raw: string, mask: string): { raw: string; formatted: string } {
  let out = "";
  let kept = "";
  let ri = 0;
  for (let mi = 0; mi < mask.length && ri < raw.length; mi++) {
    const m = mask[mi];
    if (m === "#" || m === "A") {
      while (ri < raw.length && !(m === "#" ? /\d/ : /[a-z]/i).test(raw[ri])) ri++;
      if (ri >= raw.length) break;
      const ch = m === "A" ? raw[ri].toUpperCase() : raw[ri];
      out += ch;
      kept += ch;
      ri++;
    } else out += m;
  }
  return { raw: kept, formatted: out };
}

/** Input with a fixed pattern, such as an ID or a code. The user types only digits or letters, separators appear on their own. */
const FormattedInput = React.forwardRef<HTMLInputElement, FormattedInputProps>(({ mask, value, defaultValue = "", onValueChange, hasError, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const raw = value ?? inner;
  const { formatted } = applyMask(raw, mask);
  return (
    <input
      ref={ref}
      type="text"
      inputMode={mask.includes("A") ? "text" : "numeric"}
      autoComplete="off"
      aria-invalid={hasError || undefined}
      placeholder={mask.replace(/#/g, "0").replace(/A/g, "X")}
      value={formatted}
      onChange={(e) => {
        const r = applyMask(e.target.value, mask);
        if (value === undefined) setInner(r.raw);
        onValueChange?.(r.raw, r.formatted);
      }}
      className={cn("h-11 w-full max-w-xs rounded-xl border bg-background px-3 font-mono text-sm tracking-wide text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", hasError ? "border-destructive" : "border-input", className)}
      {...props}
    />
  );
});
FormattedInput.displayName = "FormattedInput";
export { FormattedInput };
