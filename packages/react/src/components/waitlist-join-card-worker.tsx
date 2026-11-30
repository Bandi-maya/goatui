"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card, smallBtn } from "../lib/status-kit";

export interface WaitlistJoinCardPropsWorker {
  event: string;
  /** Current waitlist length, shown as context. */
  waiting?: number;
  maxQuantity?: number;
  onJoin?: (entry: { email: string; quantity: number }) => void;
  className?: string;
}

/** Waitlist form for a sold-out event. Needs a valid email; after joining it confirms and offers Leave. */
function WaitlistJoinCardWorker({ event, waiting, maxQuantity = 4, onJoin, className }: WaitlistJoinCardPropsWorker) {
  const uid = React.useId();
  const [email, setEmail] = React.useState("");
  const [qty, setQty] = React.useState(1);
  const [touched, setTouched] = React.useState(false);
  const [joined, setJoined] = React.useState<null | { email: string; quantity: number }>(null);
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const inp = "min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  if (joined) return (
    <section aria-label="Waitlist" className={cn(card, "w-full max-w-sm space-y-2", className)}>
      <p role="status" className="text-sm text-foreground">You are on the waitlist for {event}: {joined.quantity} ticket{joined.quantity === 1 ? "" : "s"}, we will write to {joined.email}.</p>
      <button type="button" className={cn(smallBtn, "border border-border")} onClick={() => setJoined(null)}>Leave waitlist</button>
    </section>
  );
  return (
    <form aria-label="Join waitlist" noValidate className={cn(card, "w-full max-w-sm space-y-3", className)} onSubmit={(e) => { e.preventDefault(); setTouched(true); if (!ok) return; const v = { email, quantity: qty }; setJoined(v); onJoin?.(v); }}>
      <div><h3 className="text-sm font-semibold text-foreground">{event} is sold out</h3>{waiting !== undefined && <p className="text-xs text-muted-foreground">{waiting} people are waiting</p>}</div>
      <div><label htmlFor={`${uid}e`} className="text-sm text-foreground">Email</label><input id={`${uid}e`} type="email" value={email} aria-invalid={touched && !ok} onChange={(e) => setEmail(e.target.value)} className={inp} />{touched && !ok && <p role="alert" className="text-xs text-destructive">Enter a valid email address.</p>}</div>
      <div><label htmlFor={`${uid}q`} className="text-sm text-foreground">Tickets</label><select id={`${uid}q`} value={qty} onChange={(e) => setQty(Number(e.target.value))} className={inp}>{Array.from({ length: maxQuantity }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}</select></div>
      <button type="submit" className={cn(smallBtn, "w-full bg-primary text-primary-foreground hover:bg-primary")}>Join waitlist</button>
    </form>
  );
}

export { WaitlistJoinCardWorker };
