"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TermsLink {
  label: string;
  href: string;
}

export interface TermsAcceptanceRowProps {
  /** Documents being accepted. */
  links: readonly TermsLink[];
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Shows an error and sets aria-invalid. Use after a failed submit. */
  error?: string;
  className?: string;
}

/** Checkbox row for accepting terms. The links open the documents without changing the checkbox. */
function TermsAcceptanceRow({ links, checked, defaultChecked = false, onCheckedChange, error, className }: TermsAcceptanceRowProps) {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked ?? inner;
  const uid = React.useId();
  return (
    <div className={className}>
      <div className="flex items-start gap-1">
        <input id={uid} type="checkbox" aria-label={`I agree to the ${links.map((l) => l.label).join(", ")}`} checked={on} aria-invalid={!!error} aria-describedby={error ? `${uid}-e` : undefined} onChange={(e) => { if (checked === undefined) setInner(e.target.checked); onCheckedChange?.(e.target.checked); }} className="m-3 size-5 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <p className="py-3 text-sm text-foreground">
          <label htmlFor={uid}>I agree to the</label>{" "}
          {links.map((l, i) => <React.Fragment key={l.href}>{i > 0 && (i === links.length - 1 ? " and " : ", ")}<a href={l.href} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4">{l.label}</a></React.Fragment>)}.
        </p>
      </div>
      {error && <p id={`${uid}-e`} role="alert" className={cn("pl-12 text-sm text-destructive")}>{error}</p>}
    </div>
  );
}

export { TermsAcceptanceRow };
