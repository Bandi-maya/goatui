"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/dev-utils";

export interface OAuthScope {
  id: string;
  description: string;
  sensitive?: boolean;
}

export interface OAuthScopePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "defaultValue"> {
  scopes: readonly OAuthScope[];
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (ids: string[]) => void;
}

/** Pick OAuth scopes. Sensitive scopes are labelled in words. */
const OAuthScopePicker = React.forwardRef<HTMLDivElement, OAuthScopePickerProps>(({ scopes, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
  const [sel, setSel] = useControllable<readonly string[]>(value, defaultValue, (v) => onValueChange?.([...v]));
  const toggle = (id: string) => setSel(sel.includes(id) ? sel.filter((s) => s !== id) : [...sel, id]);
  const sens = scopes.filter((s) => s.sensitive && sel.includes(s.id)).length;
  return (
    <fieldset ref={ref as React.Ref<HTMLFieldSetElement>} className={cn(cardShell, "max-w-[460px]", className)} {...(props as React.HTMLAttributes<HTMLFieldSetElement>)}>
      <legend className="px-1 text-sm font-bold">Scopes</legend>
      <ul>
        {scopes.map((s) => (
          <li key={s.id}>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5 text-sm">
              <input type="checkbox" checked={sel.includes(s.id)} onChange={() => toggle(s.id)} className={cn("mt-1 size-5 accent-primary", focusRing)} />
              <span><code className="font-mono font-semibold">{s.id}</code>{s.sensitive ? <span className="ml-2 text-xs font-semibold text-warning">Sensitive</span> : null}<span className="block text-xs text-muted-foreground">{s.description}</span></span>
            </label>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-1 text-xs text-muted-foreground">{sel.length} selected{sens ? `, ${sens} sensitive` : ""}</p>
    </fieldset>
  );
});
OAuthScopePicker.displayName = "OAuthScopePicker";

export { OAuthScopePicker };
