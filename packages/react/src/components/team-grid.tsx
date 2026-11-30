"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface TeamMember {
  id: string;
  name: string;
  role?: string;
  /** Avatar image URL; falls back to initials. */
  avatarUrl?: string;
}

export interface TeamGridProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: string;
  description?: string;
  members?: TeamMember[];
}

/** Migration of gallery team-1 (goat-blocks): heading + responsive member card grid. */
export const TeamGrid = React.forwardRef<HTMLElement, TeamGridProps>(function TeamGrid(
  { className, title = "Our Team", description, members = [], ...props }, ref
) {
  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 flex w-full flex-col text-center">
          <h2 className="mb-4 text-2xl font-medium text-foreground sm:text-3xl">{title}</h2>
          {description && <p className="mx-auto leading-relaxed text-muted-foreground lg:w-2/3">{description}</p>}
        </div>
        <ul className="-m-2 flex flex-wrap">
          {members.map((m) => (
            <li key={m.id} className="w-full p-2 md:w-1/2 lg:w-1/3">
              <div className="flex h-full items-center rounded-lg border border-border bg-card p-4">
                {m.avatarUrl ? (
                  <img alt="" src={m.avatarUrl} className="me-4 size-16 shrink-0 rounded-full bg-muted object-cover object-center" />
                ) : (
                  <span className="me-4 shrink-0"><InitialsAvatar name={m.name} size={64} /></span>
                )}
                <div className="min-w-0 grow">
                  <h3 className="font-medium text-foreground break-words">{m.name}</h3>
                  {m.role && <p className="text-sm text-muted-foreground">{m.role}</p>}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});
