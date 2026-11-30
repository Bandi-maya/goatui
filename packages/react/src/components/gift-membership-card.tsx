"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const money = (n: number, currency: string, locale: string) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
export interface GiftDuration { id: string; label: string; price: number }
export interface GiftMembershipCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSubmit"> {
  durations: GiftDuration[];
  duration: string | null;
  onDurationSelect: (id: string) => void;
  recipientEmail: string;
  onRecipientEmailChange: (value: string) => void;
  message: string;
  onMessageChange: (value: string) => void;
  /** Max message length. Default 140. */
  maxMessage?: number;
  onContinue: () => void;
  currency?: string;
  locale?: string;
}

/** Gift a membership: pick a length, add the recipient and a short note. */
export const GiftMembershipCard = React.forwardRef<HTMLDivElement, GiftMembershipCardProps>(({ durations, duration, onDurationSelect, recipientEmail, onRecipientEmailChange, message, onMessageChange, maxMessage = 140, onContinue, currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const id = React.useId();
  const chosen = durations.find((d) => d.id === duration);
  const valid = !!chosen && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipientEmail.trim());
  const input = "box-border w-full rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <section ref={ref} aria-label={label ?? "Gift a membership"} className={cn("box-border grid w-full max-w-md gap-3 rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <h3 className="m-0 text-base font-semibold text-foreground">Gift a membership</h3>
      <div role="radiogroup" aria-label="Gift length" className="grid auto-cols-fr grid-flow-col gap-2">
        {durations.map((d) => { const on = d.id === duration; return <button key={d.id} type="button" role="radio" aria-checked={on} onClick={() => onDurationSelect(d.id)} className={cn("box-border grid appearance-none justify-items-center gap-0.5 rounded-xl border p-2 text-center transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", on ? "border-primary bg-primary/10" : "border-border bg-transparent hover:bg-muted")}><span className="text-sm font-semibold text-foreground">{d.label}</span><span className="text-xs tabular-nums text-muted-foreground">{money(d.price, currency, locale)}</span></button>; })}
      </div>
      <div className="grid gap-1"><label htmlFor={`${id}-e`} className="text-xs font-medium text-muted-foreground">Recipient email</label><input id={`${id}-e`} type="email" value={recipientEmail} onChange={(e) => onRecipientEmailChange(e.target.value)} className={cn(input, "h-9")} /></div>
      <div className="grid gap-1"><label htmlFor={`${id}-m`} className="text-xs font-medium text-muted-foreground">Message (optional)</label><textarea id={`${id}-m`} rows={2} maxLength={maxMessage} value={message} onChange={(e) => onMessageChange(e.target.value)} className={cn(input, "resize-none py-2")} /><span className="text-right text-[11px] tabular-nums text-muted-foreground">{message.length}/{maxMessage}</span></div>
      <button type="button" disabled={!valid} onClick={onContinue} className="h-10 appearance-none rounded-lg border-0 bg-primary text-sm font-semibold text-primary-foreground active:scale-[0.98] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{chosen ? `Continue, ${money(chosen.price, currency, locale)}` : "Continue"}</button>
    </section>
  );
});
GiftMembershipCard.displayName = "GiftMembershipCard";
