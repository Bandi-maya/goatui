"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card } from "../lib/status-kit";

export interface SpeakerLink { label: string; href: string }
export interface SpeakerCardProps {
  name: string;
  role: string;
  bio?: string;
  photoSrc?: string;
  talks?: readonly string[];
  links?: readonly SpeakerLink[];
  className?: string;
}

/** Speaker profile. Long bios fold behind Read more (aria-expanded); no photo shows initials. */
function SpeakerCard({ name, role, bio, photoSrc, talks, links, className }: SpeakerCardProps) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  const long = (bio?.length ?? 0) > 120;
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
  return (
    <article className={cn(card, "w-full max-w-sm space-y-3", className)}>
      <header className="flex items-center gap-3">
        {photoSrc ? <img src={photoSrc} alt="" className="h-14 w-14 rounded-full object-cover" /> : <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-lg font-semibold text-foreground">{initials}</span>}
        <div><h3 className="text-sm font-semibold text-foreground">{name}</h3><p className="text-xs text-muted-foreground">{role}</p></div>
      </header>
      {bio && <div><p id={id} className={cn("text-sm text-muted-foreground", long && !open && "line-clamp-2")}>{bio}</p>{long && <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="min-h-11 text-sm text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{open ? "Show less" : "Read more"}</button>}</div>}
      {talks && talks.length > 0 && <ul className="list-inside list-disc text-sm text-foreground">{talks.map((t) => <li key={t}>{t}</li>)}</ul>}
      {links && links.length > 0 && <p className="flex flex-wrap gap-3 text-sm">{links.map((l) => <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{l.label}</a>)}</p>}
    </article>
  );
}

export { SpeakerCard };
