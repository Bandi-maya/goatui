"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AnnouncementDraft { title: string; message: string; audience: string; level: "info" | "warning" | "urgent" }
export interface AnnouncementComposerStripProps extends Omit<React.HTMLAttributes<HTMLFormElement>, "onSubmit"> {
  audiences: readonly string[];
  /** Characters allowed in the message. */
  maxLength?: number;
  onSend?: (draft: AnnouncementDraft) => void;
}

const LEVELS = ["info", "warning", "urgent"] as const;

/** A compact strip for writing a product announcement. Title, message with a character count, audience, level and Send. The preview line shows exactly how the banner will read, with the level as a word prefix. */
const AnnouncementComposerStrip = React.forwardRef<HTMLFormElement, AnnouncementComposerStripProps>(({ audiences, maxLength = 160, onSend, className, ...props }, ref) => {
  const [title, setTitle] = React.useState(""), [message, setMessage] = React.useState(""), [audience, setAudience] = React.useState(audiences[0] ?? ""), [level, setLevel] = React.useState<(typeof LEVELS)[number]>("info"), [sent, setSent] = React.useState(false), id = React.useId();
  const ok = title.trim() !== "" && message.trim() !== "";
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (!ok) return; onSend?.({ title: title.trim(), message: message.trim(), audience, level }); setSent(true); setTitle(""); setMessage(""); };
  const input = cn("h-11 rounded-md border border-border bg-background px-3 text-sm text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background");
  return (
    <form ref={ref} onSubmit={submit} className={cn("flex w-full max-w-2xl flex-col gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="grid gap-2 sm:grid-cols-[1fr_12rem]">
        <div className="flex flex-col"><label htmlFor={`${id}-t`} className="text-xs font-medium text-muted-foreground">Title</label><input id={`${id}-t`} value={title} onChange={(e) => { setTitle(e.target.value); setSent(false); }} className={input} /></div>
        <div className="flex flex-col"><label htmlFor={`${id}-a`} className="text-xs font-medium text-muted-foreground">Audience</label><select id={`${id}-a`} value={audience} onChange={(e) => setAudience(e.target.value)} className={input}>{audiences.map((a) => <option key={a}>{a}</option>)}</select></div>
      </div>
      <div className="flex flex-col"><label htmlFor={`${id}-m`} className="text-xs font-medium text-muted-foreground">Message</label><textarea id={`${id}-m`} rows={2} maxLength={maxLength} value={message} onChange={(e) => { setMessage(e.target.value); setSent(false); }} className={cn("resize-none rounded-md border border-border bg-background p-2 text-sm text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")} /><span className="self-end text-xs tabular-nums text-muted-foreground">{message.length} / {maxLength}</span></div>
      <p className="rounded-md border border-dashed border-border px-3 py-2 text-sm text-foreground"><span className="mr-2 font-semibold uppercase">{level}:</span>{title || "Title"}{message ? `. ${message}` : ""}</p>
      <div className="flex flex-wrap items-center gap-2">
        <div role="radiogroup" aria-label="Level" className="flex gap-1">{LEVELS.map((l) => <button key={l} type="button" role="radio" aria-checked={level === l} onClick={() => setLevel(l)} className={cn("min-h-10 rounded-md border-2 px-3 text-sm capitalize", level === l ? "border-foreground bg-foreground text-background" : "border-border text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{l}</button>)}</div>
        <p role="status" className="flex-1 text-sm text-muted-foreground">{sent ? `Sent to ${audience}` : ""}</p>
        <button type="submit" disabled={!ok} className={cn("min-h-11 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground active:scale-[0.96] disabled:opacity-50", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Send</button>
      </div>
    </form>
  );
});
AnnouncementComposerStrip.displayName = "AnnouncementComposerStrip";

export { AnnouncementComposerStrip };
