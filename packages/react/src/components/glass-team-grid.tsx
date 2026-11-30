"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassTeamMember { name: string; role?: string; initials?: string; imageSrc?: string }

export interface GlassTeamGridProps extends React.HTMLAttributes<HTMLUListElement> {
  members: readonly GlassTeamMember[];
  /** Minimum card width in px. Default 150. */
  minCardWidth?: number;
}

const initialsOf = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");

/** Team grid where each member sits on its own glass lens. Responsive without media queries. */
export function GlassTeamGrid({ members, minCardWidth = 150, className, style, ...props }: GlassTeamGridProps) {
  return (
    <ul className={cn("m-0 grid list-none gap-3 p-0", className)} style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${minCardWidth}px, 1fr))`, ...style }} {...props}>
      {members.map((m) => (
        <li key={m.name}>
          <GlassSurface radius={18} className="h-full">
            <div className="flex flex-col items-center gap-1 px-3 py-4 text-center">
              {m.imageSrc ? (
                <img src={m.imageSrc} alt="" loading="lazy" className="size-12 rounded-full object-cover" />
              ) : (
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-full border border-white/25 bg-white/15 text-sm font-semibold">{m.initials ?? initialsOf(m.name)}</span>
              )}
              <strong className="text-sm">{m.name}</strong>
              {m.role && <span className="text-xs text-white/65">{m.role}</span>}
            </div>
          </GlassSurface>
        </li>
      ))}
    </ul>
  );
}
