"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassAvatarPerson { name: string; initials?: string; online?: boolean }

export interface GlassAvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  people: readonly GlassAvatarPerson[];
  /** Shows at most this many, then a "+N" chip. Default 4. */
  max?: number;
  /** Accessible name of the group. Default "Team members". */
  label?: string;
}

const initialsOf = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");

/** Avatar row on a glass pill. Each avatar has an accessible name and optional presence. */
export function GlassAvatarGroup({ people, max = 4, label = "Team members", className, ...props }: GlassAvatarGroupProps) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <GlassSurface radius={999} className={cn("inline-block", className)}>
      <div role="group" aria-label={label} className="flex items-center -space-x-2 p-1.5 pl-3" {...props}>
        {shown.map((p) => (
          <span
            key={p.name}
            role="img"
            aria-label={p.name + (p.online === undefined ? "" : p.online ? " (online)" : " (offline)")}
            title={p.name}
            className="relative grid size-9 place-items-center rounded-full border-2 border-black bg-white/20 text-xs font-semibold"
          >
            {p.initials ?? initialsOf(p.name)}
            {p.online !== undefined && <i aria-hidden="true" className={cn("absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-black", p.online ? "bg-success" : "bg-white/40")} />}
          </span>
        ))}
        {rest > 0 && <span aria-label={`${rest} more`} className="relative grid size-9 place-items-center rounded-full border-2 border-black bg-white/10 text-xs">+{rest}</span>}
      </div>
    </GlassSurface>
  );
}
