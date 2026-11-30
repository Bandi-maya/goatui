"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PermissionState = "allow" | "deny" | "inherit";
export interface PermissionCellProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value" | "defaultValue" | "onChange"> {
  /** Role name, for the accessible label. */
  role: string;
  /** Permission name, for the accessible label. */
  permission: string;
  value?: PermissionState;
  defaultValue?: PermissionState;
  /** Value the cell takes from its parent role when set to inherit. */
  inheritedFrom?: PermissionState;
  onValueChange?: (value: PermissionState) => void;
}

const ORDER: PermissionState[] = ["inherit", "allow", "deny"];
const WORD: Record<PermissionState, string> = { allow: "Allowed", deny: "Denied", inherit: "Inherited" };

/** One cell of a role by permission matrix. A press cycles inherit, allow, deny. Allow is a tick in a solid box, deny a cross in an outlined box, inherit a dashed box that shows the parent value. */
const PermissionCell = React.forwardRef<HTMLButtonElement, PermissionCellProps>(({ role, permission, value, defaultValue = "inherit", inheritedFrom = "deny", onValueChange, className, type = "button", ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue), v = value ?? inner;
  const next = () => { const n = ORDER[(ORDER.indexOf(v) + 1) % ORDER.length]; setInner(n); onValueChange?.(n); };
  const shown = v === "inherit" ? inheritedFrom : v;
  return (
    <button ref={ref} type={type} aria-label={`${role}, ${permission}: ${WORD[v]}${v === "inherit" ? ` (${WORD[inheritedFrom].toLowerCase()})` : ""}`} onClick={next} className={cn("flex h-11 w-11 items-center justify-center rounded-md border-2 active:scale-[0.92]", v === "allow" ? "border-foreground bg-foreground text-background" : v === "deny" ? "border-foreground bg-card text-foreground" : "border-dashed border-border bg-card text-muted-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)} {...props}>
      <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">{shown === "allow" ? <path d="M4 10.5l4 4 8-9" /> : <path d="M5 5l10 10M15 5L5 15" />}</svg>
    </button>
  );
});
PermissionCell.displayName = "PermissionCell";

export { PermissionCell };
