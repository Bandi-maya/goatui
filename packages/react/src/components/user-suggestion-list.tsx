"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { type LoaderBaseProps } from "../lib/loader-utils";

export interface SuggestUser {
  id: string;
  name: string;
  handle: string;
  role?: string;
}

export interface UserSuggestionListProps extends Omit<LoaderBaseProps, "children" | "onToggle" | "onSelect"> {
  /** All people. */
  users: SuggestUser[];
  /** Filter text without the "@". */
  query: string;
  /** Called when a person is chosen by click or Enter. */
  onSelect?: (user: SuggestUser) => void;
  /** Text shown when nothing matches. */
  emptyLabel?: string;
}

function initials(name: string) {
  return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

function Highlight({ text, q }: { text: string; q: string }) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-primary/15 text-foreground">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

/** Filtered @user list with keyboard navigation. Focus it and use arrows and Enter. */
export const UserSuggestionList = React.forwardRef<HTMLDivElement, UserSuggestionListProps>(
  ({ users, query, onSelect, emptyLabel = "No people found", className, ...props }, ref) => {
    const uid = React.useId();
    const q = query.trim().replace(/^@/, "");
    const list = users.filter((u) => `${u.name} ${u.handle}`.toLowerCase().includes(q.toLowerCase()));
    const [i, setI] = React.useState(0);
    React.useEffect(() => setI(0), [q]);
    const cur = Math.min(i, Math.max(0, list.length - 1));
    return (
      <div
        ref={ref}
        role="listbox"
        tabIndex={0}
        aria-label="People"
        aria-activedescendant={list[cur] ? `${uid}-${list[cur].id}` : undefined}
        className={cn("w-64 overflow-hidden rounded-xl border border-border bg-card p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setI(Math.min(list.length - 1, cur + 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setI(Math.max(0, cur - 1)); }
          else if (e.key === "Enter" && list[cur]) { e.preventDefault(); onSelect?.(list[cur]); }
        }}
        {...props}
      >
        {list.length === 0 && <div className="px-3 py-2 text-xs text-muted-foreground">{emptyLabel}</div>}
        {list.map((u, n) => (
          <div
            key={u.id}
            id={`${uid}-${u.id}`}
            role="option"
            aria-selected={n === cur}
            onPointerEnter={() => setI(n)}
            onClick={() => onSelect?.(u)}
            className={cn("flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors", n === cur ? "bg-secondary" : "bg-transparent")}
          >
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">{initials(u.name)}</span>
            <span className="grid min-w-0 flex-1 leading-tight">
              <span className="truncate text-sm font-medium text-foreground"><Highlight text={u.name} q={q} /></span>
              <span className="truncate text-xs text-muted-foreground">@<Highlight text={u.handle} q={q} />{u.role ? ` \u00B7 ${u.role}` : ""}</span>
            </span>
          </div>
        ))}
      </div>
    );
  }
);
UserSuggestionList.displayName = "UserSuggestionList";
