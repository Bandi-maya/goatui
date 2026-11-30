"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FieldErrorSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Field name (or id) to message. Empty messages are skipped. */
  errors: Record<string, string | undefined>;
  /** Field name to visible label. Falls back to the name. */
  labels?: Record<string, string>;
  /** Heading text. Default "Fix these fields". */
  title?: string;
  /** Move focus to the summary when it appears. Default false. */
  focusOnMount?: boolean;
}

/** Error list for the top of a form. Each item links to its field and moves focus there. Renders nothing when there are no errors. */
export const FieldErrorSummary = React.forwardRef<HTMLDivElement, FieldErrorSummaryProps>(({ errors, labels, title = "Fix these fields", focusOnMount = false, className, ...props }, ref) => {
  const entries = Object.entries(errors).filter(([, m]) => m);
  const inner = React.useRef<HTMLDivElement | null>(null);
  const has = entries.length > 0;
  React.useEffect(() => { if (has && focusOnMount) inner.current?.focus(); }, [has, focusOnMount]);
  if (!has) return null;
  const setRefs = (n: HTMLDivElement | null) => {
    inner.current = n;
    if (typeof ref === "function") ref(n);
    else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = n;
  };
  return (
    <div ref={setRefs} role="alert" tabIndex={-1} className={cn("rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props}>
      <p className="font-semibold text-destructive">{title}</p>
      <ul className="mt-2 space-y-1">
        {entries.map(([name, message]) => (
          <li key={name}>
            <a
              href={`#${name}`}
              onClick={(e) => {
                const el = document.getElementById(name);
                if (el) { e.preventDefault(); el.focus(); }
              }}
              className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4"
            >
              {labels?.[name] ?? name}: {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
});
FieldErrorSummary.displayName = "FieldErrorSummary";
