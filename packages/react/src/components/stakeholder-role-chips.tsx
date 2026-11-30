import * as React from "react";
import { cn } from "../lib/utils";
import { initials, ring } from "./crm-bits";

export type StakeholderRole = "champion" | "blocker" | "decision-maker" | "influencer" | "user";
export interface Stakeholder { id: string; name: string; role: StakeholderRole }
export interface StakeholderRoleChipsProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect"> {
  people: Stakeholder[];
  onOpenPerson?: (id: string) => void;
}

const roles: Record<StakeholderRole, { label: string; chip: string }> = {
  champion: { label: "Champion", chip: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300" },
  blocker: { label: "Blocker", chip: "bg-red-500/15 text-red-800 dark:text-red-300" },
  "decision-maker": { label: "Decision maker", chip: "bg-sky-500/15 text-sky-800 dark:text-sky-300" },
  influencer: { label: "Influencer", chip: "bg-amber-500/15 text-amber-800 dark:text-amber-300" },
  user: { label: "User", chip: "bg-muted text-muted-foreground" },
};

/** Contacts on an account, each with a role tag such as Champion or Blocker. Chips wrap to the next line and open the contact when pressed. */
const StakeholderRoleChips = React.forwardRef<HTMLUListElement, StakeholderRoleChipsProps>(({ people, onOpenPerson, className, ...props }, ref) => (
  <ul ref={ref} aria-label="Stakeholders" className={cn("m-0 flex max-w-full list-none flex-wrap gap-2 p-0", className)} {...props}>
    {people.map((p) => (
      <li key={p.id} className="list-none">
        <button type="button" onClick={() => onOpenPerson?.(p.id)} className={cn("inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-border py-1 pl-1.5 pr-1.5 text-sm transition-[background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted", ring)}>
          <span aria-hidden className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-foreground">{initials(p.name)}</span>
          <span className="truncate font-medium text-foreground">{p.name}</span>
          <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-medium", roles[p.role].chip)}>{roles[p.role].label}</span>
        </button>
      </li>
    ))}
  </ul>
));
StakeholderRoleChips.displayName = "StakeholderRoleChips";
export { StakeholderRoleChips };
