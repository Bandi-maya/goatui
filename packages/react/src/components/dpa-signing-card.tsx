"use client";

import * as React from "react";
import { primaryBtn, quietBtn } from "../lib/legal-kit";
import { card } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface DpaSignature {
  name: string;
  title: string;
  signedAt: string;
}

export interface DpaSigningCardProps {
  /** Link to the agreement text. */
  documentHref: string;
  /** Version label of the agreement. */
  version: string;
  /** Called with the signer details on Sign. */
  onSign?: (sig: DpaSignature) => void;
  /** Already signed. Shows the record instead of the form. */
  signed?: DpaSignature;
  className?: string;
}

/** Data processing agreement signing card: read the document, give name and title, confirm authority, sign. Sign stays off until all three are done. */
function DpaSigningCard({ documentHref, version, onSign, signed, className }: DpaSigningCardProps) {
  const [name, setName] = React.useState("");
  const [title, setTitle] = React.useState("");
  const [auth, setAuth] = React.useState(false);
  const [done, setDone] = React.useState<DpaSignature | undefined>(signed);
  const uid = React.useId();
  const ok = name.trim() && title.trim() && auth;
  const input = "mt-1 min-h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <section aria-label="Data processing agreement" className={cn(card, "w-full max-w-md", className)}>
      <h3 className="text-base font-semibold">Data processing agreement</h3>
      <p className="text-sm text-muted-foreground">Version {version}. <a href={documentHref} target="_blank" rel="noreferrer" className="underline underline-offset-4">Read the agreement</a></p>
      {done ? <p role="status" className="mt-3 text-sm text-success">Signed by {done.name}, {done.title}, on {done.signedAt}.</p> : (
        <form className="mt-3 space-y-3" onSubmit={(e) => { e.preventDefault(); if (!ok) return; const s = { name: name.trim(), title: title.trim(), signedAt: new Date().toISOString().slice(0, 10) }; setDone(s); onSign?.(s); }}>
          <div><label htmlFor={`${uid}-n`} className="text-sm">Full name</label><input id={`${uid}-n`} value={name} onChange={(e) => setName(e.target.value)} className={input} /></div>
          <div><label htmlFor={`${uid}-t`} className="text-sm">Job title</label><input id={`${uid}-t`} value={title} onChange={(e) => setTitle(e.target.value)} className={input} /></div>
          <label className="flex items-start gap-1 text-sm"><input type="checkbox" checked={auth} onChange={(e) => setAuth(e.target.checked)} className="m-3 size-5 accent-primary" /><span className="py-3">I am authorized to sign for my organization.</span></label>
          <div className="flex gap-2"><button type="submit" disabled={!ok} className={primaryBtn}>Sign agreement</button><button type="button" className={quietBtn} onClick={() => { setName(""); setTitle(""); setAuth(false); }}>Clear</button></div>
        </form>
      )}
    </section>
  );
}

export { DpaSigningCard };
