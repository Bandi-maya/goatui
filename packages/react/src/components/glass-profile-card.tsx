"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassProfileStat { label: string; value: string }

export interface GlassProfileCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  name: string;
  bio?: string;
  initials?: string;
  imageSrc?: string;
  stats?: readonly GlassProfileStat[];
  following?: boolean;
  defaultFollowing?: boolean;
  /** Shows the follow button when set. */
  onFollowingChange?: (following: boolean) => void;
}

const initialsOf = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");

/** Profile card on a glass lens with stats and a follow toggle. */
export function GlassProfileCard({ name, bio, initials, imageSrc, stats = [], following, defaultFollowing = false, onFollowingChange, className, ...props }: GlassProfileCardProps) {
  const [on, setOn] = useControllable(following, defaultFollowing, onFollowingChange);
  return (
    <GlassSurface radius={22} as="article" className={cn("w-full max-w-xs", className)} {...props}>
      <div className="p-4">
        <div className="flex items-center gap-3">
          {imageSrc ? (
            <img src={imageSrc} alt="" loading="lazy" className="size-12 rounded-full object-cover" />
          ) : (
            <span aria-hidden="true" className="grid size-12 place-items-center rounded-full border border-white/25 bg-white/15 text-sm font-semibold">{initials ?? initialsOf(name)}</span>
          )}
          <div className="min-w-0">
            <strong className="block truncate">{name}</strong>
            {bio && <p className="m-0 text-xs text-white/65">{bio}</p>}
          </div>
        </div>
        {stats.length > 0 && (
          <dl className="m-0 mt-3 grid grid-cols-3 gap-2 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="m-0 text-base font-semibold tabular-nums">{s.value}</dd>
                <dt className="text-[11px] text-white/60">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
        {onFollowingChange && (
          <button type="button" aria-pressed={on} onClick={() => setOn(!on)} className={cn("mt-3 min-h-11 w-full rounded-full border text-sm font-medium", glassFocus, on ? "border-white/40 bg-white/15" : "border-white bg-white text-black")}>
            {on ? "Following" : "Follow"}
          </button>
        )}
      </div>
    </GlassSurface>
  );
}
