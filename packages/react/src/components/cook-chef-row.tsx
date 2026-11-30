"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CookChefRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Chef name. */
  chef: string;
  /** Role text, for example Head chef. */
  role?: string;
  /** Cuisines or styles taught. */
  styles: string[];
  /** Short note from the school. */
  note?: string;
  /** Controlled following state. */
  following?: boolean;
  /** Initial following state when uncontrolled. */
  defaultFollowing?: boolean;
  /** Called when the following state changes. */
  onFollowingChange?: (following: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A chef row. Initials in a bordered badge, the name and role, the styles taught as plain tags and a Follow toggle with aria-pressed. Written out as Following this chef or Not following. Details are props. */
const CookChefRow = React.forwardRef<HTMLDivElement, CookChefRowProps>(({ chef, role, styles, note, following, defaultFollowing = false, onFollowingChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(following, defaultFollowing, onFollowingChange);
  const initials = chef.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex items-start gap-3"><span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border-2 border-primary text-sm font-semibold text-foreground">{initials}</span><div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold text-foreground">{chef}</p>{role && <p className="text-xs text-muted-foreground">{role}</p>}<ul className="mt-1 flex flex-wrap gap-1">{styles.map((s) => <li key={s} className="rounded-md border-2 border-border px-2 text-xs text-foreground">{s}</li>)}</ul></div></div>
      {note && <p className="mt-2 break-words text-xs text-muted-foreground">{note}</p>}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2"><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Following this chef" : "Not following"}</p><button type="button" aria-pressed={on} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on ? "Unfollow" : "Follow"}</button></div>
    </div>
  );
});
CookChefRow.displayName = "CookChefRow";

export { CookChefRow };
