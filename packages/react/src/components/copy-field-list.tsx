"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CopyField {
  id: string;
  label: string;
  value: string;
  /** Masks the value until the eye button is pressed. */
  secret?: boolean;
}

export interface CopyFieldListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  fields: readonly CopyField[];
  title?: string;
  /** Called after a value is written to the clipboard. */
  onFieldCopy?: (field: CopyField) => void;
  /** Milliseconds the check mark stays. */
  copiedMs?: number;
}

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const icon = "grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted-foreground transition-transform duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted";

const Svg = ({ d }: { d: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);

/** Credential rows with a mask toggle and a copy button that confirms in place. */
export const CopyFieldList = React.forwardRef<HTMLDivElement, CopyFieldListProps>(
  ({ fields, title, onFieldCopy, copiedMs = 1200, className, ...props }, ref) => {
    const [shown, setShown] = React.useState<string | null>(null);
    const [copied, setCopied] = React.useState<string | null>(null);
    const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
    React.useEffect(() => () => clearTimeout(timer.current), []);
    const copy = async (f: CopyField) => {
      try { await navigator.clipboard.writeText(f.value); } catch { /* clipboard blocked: still confirm nothing */ return; }
      setCopied(f.id);
      onFieldCopy?.(f);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), copiedMs);
    };
    return (
      <div ref={ref} className={cn("w-fit min-w-0 max-w-full rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
        {title && <h3 className="m-0 mb-2 text-sm font-semibold">{title}</h3>}
        <ul className="m-0 grid list-none gap-1 p-0">
          {fields.map((f) => {
            const hidden = f.secret && shown !== f.id;
            return (
              <li key={f.id} className="flex items-center gap-1">
                <div className="min-w-0 flex-1">
                  <strong className="block text-xs font-medium text-muted-foreground">{f.label}</strong>
                  <code className="block max-w-[15rem] truncate font-mono text-sm sm:max-w-xs">{hidden ? "•".repeat(18) : f.value}</code>
                </div>
                {f.secret && (
                  <button type="button" aria-pressed={!hidden} aria-label={`${hidden ? "Reveal" : "Hide"} ${f.label}`} onClick={() => setShown(hidden ? f.id : null)} className={cn(icon, ring)}>
                    <Svg d={hidden ? "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" : "M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.2 3.9M6.6 7.6A17 17 0 0 0 2 12s3.5 6 10 6a9.7 9.7 0 0 0 4-.9"} />
                  </button>
                )}
                <button type="button" aria-label={`Copy ${f.label}`} onClick={() => copy(f)} className={cn(icon, ring, copied === f.id && "text-primary")}>
                  <Svg d={copied === f.id ? "m5 12.5 4.5 4.5L19 7.5" : "M9 9h10v10H9zM5 15V5h10"} />
                </button>
              </li>
            );
          })}
        </ul>
        <span role="status" className="sr-only">{copied ? "Copied" : ""}</span>
      </div>
    );
  },
);
CopyFieldList.displayName = "CopyFieldList";
