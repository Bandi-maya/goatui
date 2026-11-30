"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";
import type { TeamMember } from "./team-grid";

export interface TeamMemberProfile extends TeamMember {
  bio?: string;
  links?: { label: string; href: string }[];
}

export interface TeamMemberCardsProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: string;
  description?: string;
  members?: TeamMemberProfile[];
  columns?: 2 | 3 | 4;
}

/** Larger team cards with bio and social links, companion to TeamGrid. */
export const TeamMemberCards = React.forwardRef<HTMLElement, TeamMemberCardsProps>(function TeamMemberCards(
  { className, title, description, members = [], columns = 3, ...props }, ref
) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {(title || description) && (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            {title && <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h2>}
            {description && <p className="mt-4 text-pretty text-muted-foreground">{description}</p>}
          </div>
        )}
        <ul className={cn("grid gap-6", cols)}>
          {members.map((m) => (
            <li key={m.id} className="rounded-xl border border-border bg-card p-6 text-center text-card-foreground">
              <div className="mx-auto w-fit">
                {m.avatarUrl ? (
                  <img alt="" src={m.avatarUrl} className="size-20 rounded-full bg-muted object-cover object-center" />
                ) : (
                  <InitialsAvatar name={m.name} size={80} />
                )}
              </div>
              <h3 className="mt-4 font-semibold text-foreground break-words">{m.name}</h3>
              {m.role && <p className="text-sm text-primary">{m.role}</p>}
              {m.bio && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.bio}</p>}
              {m.links && m.links.length > 0 && (
                <div className="mt-4 flex justify-center gap-3">
                  {m.links.map((l) => (
                    <a key={l.href + l.label} href={l.href} className={cn("text-sm font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline", FOCUS_RING)}>
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});
