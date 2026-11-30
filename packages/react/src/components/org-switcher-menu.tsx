"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OgBuilding, OgCheck, OgChevronDown } from "./org-extras-shared";

export interface OrgItem {
  id: string;
  name: string;
  plan?: string;
  memberCount?: number;
}

export interface OrgSwitcherMenuProps {
  orgs?: OrgItem[];
  current?: string;
  defaultCurrent?: string;
  onSwitch?: (id: string) => void;
  onCreateOrg?: () => void;
  className?: string;
}

const DEFAULT_ORGS: OrgItem[] = [
  { id: "acme", name: "Acme Studio", plan: "Pro", memberCount: 14 },
  { id: "side", name: "Side Projects", plan: "Free", memberCount: 2 },
  { id: "client", name: "Client Work", plan: "Team", memberCount: 6 },
];

const OrgSwitcherMenu = React.forwardRef<HTMLDivElement, OrgSwitcherMenuProps>(
  ({ orgs = DEFAULT_ORGS, current, defaultCurrent = DEFAULT_ORGS[0].id, onSwitch, onCreateOrg, className }, ref) => {
    const [inner, setInner] = React.useState(defaultCurrent);
    const active = current ?? inner;
    const [open, setOpen] = React.useState(false);
    const rootRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      if (!open) return;
      const onDown = (e: MouseEvent) => {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
      };
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      document.addEventListener("mousedown", onDown);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("mousedown", onDown);
        document.removeEventListener("keydown", onKey);
      };
    }, [open]);

    const choose = (id: string) => {
      if (current === undefined) setInner(id);
      onSwitch?.(id);
      setOpen(false);
    };

    const activeOrg = orgs.find((o) => o.id === active);

    return (
      <div
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("relative w-64", className)}
      >
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center gap-2.5 rounded-lg border border-border bg-background px-3 py-2 hover:bg-accent"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-foreground"><OgBuilding width={14} height={14} /></span>
          <span className="min-w-0 flex-1 truncate text-left text-sm font-medium text-foreground">{activeOrg?.name ?? "Select org"}</span>
          <OgChevronDown width={13} height={13} className="shrink-0 text-muted-foreground" />
        </button>
        {open ? (
          <div role="menu" aria-label="Switch organisation" className="absolute z-40 mt-1 w-full rounded-lg border border-border bg-popover py-1 shadow-xl">
            {orgs.map((org) => (
              <button
                key={org.id}
                type="button"
                role="menuitem"
                onClick={() => choose(org.id)}
                className="flex w-full items-center gap-2.5 px-3 py-2 text-left hover:bg-accent"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-popover-foreground">{org.name}</p>
                  {org.memberCount !== undefined ? (
                    <p className="text-[10px] text-muted-foreground">{org.memberCount} members</p>
                  ) : null}
                </div>
                {org.plan ? (
                  <span className="shrink-0 rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">{org.plan}</span>
                ) : null}
                {org.id === active ? <OgCheck width={13} height={13} className="shrink-0 text-primary" /> : null}
              </button>
            ))}
            {onCreateOrg ? (
              <button
                type="button"
                role="menuitem"
                onClick={() => { onCreateOrg(); setOpen(false); }}
                className="mt-1 w-full border-t border-border px-3 py-2 text-left text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                + Create organisation
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  },
);
OrgSwitcherMenu.displayName = "OrgSwitcherMenu";
export { OrgSwitcherMenu };
