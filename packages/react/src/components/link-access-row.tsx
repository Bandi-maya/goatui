"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type LinkAccess = "off" | "view" | "comment" | "edit";

export interface LinkAccessRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** The share link text. Shown shortened. */
  link: string;
  access?: LinkAccess;
  defaultAccess?: LinkAccess;
  onAccessChange?: (access: LinkAccess) => void;
  onCopyLink?: (link: string) => void;
}

const OPTS: { v: LinkAccess; label: string; says: string }[] = [
  { v: "off", label: "Off", says: "Link is off. Nobody can open it." },
  { v: "view", label: "View", says: "Anyone with the link can view." },
  { v: "comment", label: "Comment", says: "Anyone with the link can view and comment." },
  { v: "edit", label: "Edit", says: "Anyone with the link can edit." },
];
const F = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A share link row with its permission. The link and a Copy button, a four way radio group (Off, View, Comment, Edit), and a sentence that spells out who can do what. Copy is disabled while the link is off. */
const LinkAccessRow = React.forwardRef<HTMLDivElement, LinkAccessRowProps>(({ link, access, defaultAccess = "view", onAccessChange, onCopyLink, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultAccess), cur = access ?? inner, [copied, setCopied] = React.useState(false);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center gap-2"><p className={cn("min-w-0 flex-1 truncate rounded-md border border-border px-2 py-2 font-mono text-xs", cur === "off" ? "text-muted-foreground line-through" : "text-foreground")}>{link}</p><button type="button" disabled={cur === "off"} onClick={() => { setCopied(true); onCopyLink?.(link); setTimeout(() => setCopied(false), 1500); }} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground disabled:border-border disabled:text-muted-foreground", F)}><span aria-live="polite">{copied ? "Copied" : "Copy"}</span></button></div>
      <div role="radiogroup" aria-label="Who can open the link" className="mt-2 grid grid-cols-2 gap-1 min-[420px]:grid-cols-4">{OPTS.map((o) => { const on = cur === o.v; return <button key={o.v} type="button" role="radio" aria-checked={on} onClick={() => { setInner(o.v); onAccessChange?.(o.v); }} className={cn("min-h-10 rounded-md border-2 border-foreground text-sm font-semibold", on ? "bg-foreground text-background" : "text-foreground", F)}>{o.label}</button>; })}</div>
      <p className="mt-1.5 text-xs text-muted-foreground" aria-live="polite">{OPTS.find((o) => o.v === cur)?.says}</p>
    </div>
  );
});
LinkAccessRow.displayName = "LinkAccessRow";

export { LinkAccessRow };
