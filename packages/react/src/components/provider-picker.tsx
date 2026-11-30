"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface Provider { id: string; name: string; role: string; /** Next opening, such as "Tomorrow 10:00". */ next?: string; available?: boolean }

export interface ProviderPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  providers: Provider[];
  /** Controlled selected provider id. Includes "any" for the first available. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Adds an "Any available" first option. */
  allowAny?: boolean;
}

const initials = (n: string) => n.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");

/** Choose who to book with. Radio cards with initials, role and next opening; unavailable people are shown but disabled; "Any available" is optional. */
const ProviderPicker = React.forwardRef<HTMLDivElement, ProviderPickerProps>(({ providers, value, defaultValue, onValueChange, allowAny = true, className, ...props }, ref) => {
  const [sel, setSel] = useControllable<string | undefined>(value, defaultValue ?? (allowAny ? "any" : providers.find((p) => p.available !== false)?.id), (v) => v && onValueChange?.(v));
  const items = [...(allowAny ? [{ id: "any", name: "Any available", role: "First open time", next: undefined as string | undefined, available: true }] : []), ...providers];
  return (
    <div ref={ref} role="radiogroup" aria-label="Choose a provider" className={cn("flex w-80 max-w-full flex-col gap-1", className)} {...props}>
      {items.map((p) => (
        <button key={p.id} type="button" role="radio" aria-checked={sel === p.id} disabled={p.available === false} onClick={() => setSel(p.id)} className={cn("flex min-h-14 items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-4 text-left transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", sel === p.id ? "border-transparent bg-primary text-primary-foreground" : "border-border [@media(hover:hover)]:hover:bg-muted")}>
          <span aria-hidden className={cn("inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-medium", sel === p.id ? "bg-primary-foreground/20" : "bg-muted")}>{p.id === "any" ? "A" : initials(p.name)}</span>
          <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{p.name}</span><span className={cn("block truncate text-xs", sel === p.id ? "opacity-80" : "text-muted-foreground")}>{p.role}</span></span>
          {p.available === false ? <span className="text-xs">Unavailable</span> : p.next && <span className="shrink-0 text-xs tabular-nums opacity-80">{p.next}</span>}
        </button>
      ))}
    </div>
  );
});
ProviderPicker.displayName = "ProviderPicker";

export { ProviderPicker };
