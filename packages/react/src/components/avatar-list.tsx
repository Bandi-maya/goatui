"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials } from "../lib/initials";

export interface AvatarListPerson {
  id: string;
  name: string;
  role?: string;
  src?: string;
  /** Presence dot. */
  status?: "online" | "away" | "offline";
}

export interface AvatarListProps extends React.HTMLAttributes<HTMLUListElement> {
  people: readonly AvatarListPerson[];
  /** "stack" overlaps avatars and adds a +N chip. "rows" shows name and role. */
  layout?: "stack" | "rows";
  /** Avatars shown in stack layout before the +N chip. */
  max?: number;
}

const DOT = { online: "bg-primary", away: "bg-muted-foreground", offline: "bg-border" } as const;

/** People as an overlapping stack or as rows with presence dots. */
const AvatarList = React.forwardRef<HTMLUListElement, AvatarListProps>(({ people, layout = "stack", max = 4, className, ...props }, ref) => {
  if (layout === "rows") {
    return (
      <ul ref={ref} className={cn("flex flex-col gap-1", className)} {...props}>
        {people.map((p) => (
          <li key={p.id} className="flex min-h-12 items-center gap-3 rounded-md px-2 py-1.5">
            <span className="relative"><Initials name={p.name} src={p.src} size={36} />{p.status && <span role="img" aria-label={p.status} className={cn("absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background", DOT[p.status])} />}</span>
            <span className="min-w-0"><span className="block truncate text-sm font-medium text-foreground">{p.name}</span>{p.role && <span className="block truncate text-xs text-muted-foreground">{p.role}</span>}</span>
          </li>
        ))}
      </ul>
    );
  }
  const shown = people.slice(0, max);
  const extra = people.length - shown.length;
  return (
    <ul ref={ref} aria-label={`${people.length} people`} className={cn("flex items-center", className)} {...props}>
      {shown.map((p) => (
        <li key={p.id} title={p.name} className="-ml-2 first:ml-0"><Initials name={p.name} src={p.src} size={36} className="border-2 border-background" /><span className="sr-only">{p.name}</span></li>
      ))}
      {extra > 0 && <li className="-ml-2 flex h-9 min-w-9 items-center justify-center rounded-full border-2 border-background bg-muted px-1 text-xs font-medium tabular-nums text-foreground">+{extra}</li>}
    </ul>
  );
});
AvatarList.displayName = "AvatarList";

export { AvatarList };
