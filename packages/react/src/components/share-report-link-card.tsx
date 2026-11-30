"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type ShareAccess = "restricted" | "workspace" | "anyone";

export interface ShareReportLinkCardProps extends Omit<LoaderBaseProps, "children" | "title" | "onChange" | "onCopy"> {
  url: string;
  access: ShareAccess;
  onAccessChange: (next: ShareAccess) => void;
  /** Called when Copy is pressed. Return a promise to show the copied state after it resolves. */
  onCopy?: (url: string) => void | Promise<void>;
  /** Expiry text such as "Expires Dec 31". */
  expires?: string;
}

const OPTS: { id: ShareAccess; text: string }[] = [{ id: "restricted", text: "Invited only" }, { id: "workspace", text: "Workspace" }, { id: "anyone", text: "Anyone with link" }];

/** Share link with an access level and a Copy button. Link is disabled when access is invited only. */
export const ShareReportLinkCard = React.forwardRef<HTMLDivElement, ShareReportLinkCardProps>(({ url, access, onAccessChange, onCopy, expires, className, label, ...props }, ref) => {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    await onCopy?.(url);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };
  const off = access === "restricted";
  return (
    <div ref={ref} role="group" aria-label={label ?? "Share report"} className={cn("box-border grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div role="radiogroup" aria-label="Link access" className="grid gap-1 rounded-lg bg-muted p-1">
        {OPTS.map((o) => <button key={o.id} type="button" role="radio" aria-checked={access === o.id} onClick={() => onAccessChange(o.id)} className={cn("h-7 appearance-none rounded-md border-0 px-2 text-left text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", access === o.id ? "bg-card text-foreground shadow-sm" : "bg-transparent text-muted-foreground hover:text-foreground")}>{o.text}</button>)}
      </div>
      <div className="flex items-center gap-2"><input readOnly aria-label="Report link" value={url} disabled={off} className="box-border h-8 min-w-0 flex-1 appearance-none rounded-md border border-border bg-background px-2 text-xs text-foreground disabled:opacity-50" /><button type="button" onClick={copy} disabled={off} className="h-8 shrink-0 appearance-none rounded-md border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 motion-reduce:active:scale-100">{copied ? "Copied" : "Copy"}</button></div>
      <p className="m-0 text-[11px] text-muted-foreground" aria-live="polite">{off ? "Only invited people can open this report." : expires ?? "No expiry."}</p>
    </div>
  );
});
ShareReportLinkCard.displayName = "ShareReportLinkCard";
