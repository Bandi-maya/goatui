"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassLogo { name: string; /** Optional logo node. The name is the accessible text. */ logo?: React.ReactNode }

export interface GlassLogoCloudProps extends React.HTMLAttributes<HTMLDivElement> {
  logos: readonly GlassLogo[];
  /** Line above the logos. */
  label?: string;
}

/** A "trusted by" strip on a glass lens. Pass your own logo nodes or show names. */
export function GlassLogoCloud({ logos, label, className, ...props }: GlassLogoCloudProps) {
  return (
    <GlassSurface radius={18} className={cn("w-full", className)} {...props}>
      <div className="px-4 py-4 text-center">
        {label && <p className="m-0 mb-2 text-xs uppercase tracking-wide text-white/60">{label}</p>}
        <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-6 gap-y-2 p-0">
          {logos.map((l) => (
            <li key={l.name} className="text-sm font-semibold text-white/85">
              {l.logo ? <><span aria-hidden="true">{l.logo}</span><span className="sr-only">{l.name}</span></> : l.name}
            </li>
          ))}
        </ul>
      </div>
    </GlassSurface>
  );
}
