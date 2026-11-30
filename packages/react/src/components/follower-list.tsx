"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { UserAvatar } from "./user-avatar";
import { FollowButton } from "./follow-button";

export interface FollowerPerson {
  id: string;
  name: string;
  handle?: string;
  avatarSrc?: string;
  following?: boolean;
  /** Hide the follow button, e.g. for the signed-in user. */
  isSelf?: boolean;
}

export interface FollowerListProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "children" | "onSelect"> {
  people: readonly FollowerPerson[];
  onFollowChange?: (id: string, following: boolean) => void | Promise<void>;
  onSelect?: (id: string) => void;
  emptyText?: string;
}

/** People list with a follow button per row. Rows open a profile when onSelect is set. */
const FollowerList = React.forwardRef<HTMLUListElement, FollowerListProps>(({ people, onFollowChange, onSelect, emptyText = "No one here yet.", className, ...props }, ref) => {
  if (people.length === 0) return <p className="py-6 text-center text-xs text-muted-foreground">{emptyText}</p>;
  return (
    <ul ref={ref} className={cn("divide-y divide-border", className)} {...props}>
      {people.map((p) => {
        const who = (
          <>
            <UserAvatar name={p.name} src={p.avatarSrc} />
            <span className="min-w-0 text-left">
              <span className="block truncate text-sm font-medium text-foreground">{p.name}</span>
              {p.handle && <span className="block truncate text-xs text-muted-foreground">{p.handle}</span>}
            </span>
          </>
        );
        return (
          <li key={p.id} className="flex min-h-14 items-center gap-3 py-2">
            {onSelect ? (
              <button type="button" onClick={() => onSelect(p.id)} className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {who}
              </button>
            ) : (
              <div className="flex min-w-0 flex-1 items-center gap-3">{who}</div>
            )}
            {!p.isSelf && <FollowButton name={p.name} defaultFollowing={p.following} onFollowChange={(next) => onFollowChange?.(p.id, next)} />}
          </li>
        );
      })}
    </ul>
  );
});
FollowerList.displayName = "FollowerList";

export { FollowerList };
