"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ReturnLabelCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  /** Image URL of the QR code. Generate it on the server. */
  qrSrc: string;
  /** Text code shown under the QR for staff to type in. */
  code: string;
  carrier: string;
  /** Text such as "Valid until Dec 20". */
  validUntil?: string;
  onDownload?: () => void;
  onCopyCode?: (code: string) => void | Promise<void>;
}

/** QR label for a drop-off. Shows the code as text and optional Download and Copy code buttons. */
export const ReturnLabelCard = React.forwardRef<HTMLDivElement, ReturnLabelCardProps>(({ qrSrc, code, carrier, validUntil, onDownload, onCopyCode, className, label, ...props }, ref) => {
  const [copied, setCopied] = React.useState(false);
  const t = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(t.current), []);
  const copy = async () => { await onCopyCode?.(code); setCopied(true); clearTimeout(t.current); t.current = setTimeout(() => setCopied(false), 1600); };
  return (
    <div ref={ref} role="group" aria-label={label ?? "Return label"} className={cn("box-border grid w-full max-w-xs justify-items-center gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <span className="text-xs font-medium text-muted-foreground">{carrier} return label</span>
      <img src={qrSrc} alt={`QR code for return ${code}`} width={160} height={160} className="block size-40 rounded-lg bg-white p-2" />
      <span className="font-mono text-sm font-semibold tracking-wider text-foreground">{code}</span>
      {validUntil && <span className="text-xs text-muted-foreground">{validUntil}</span>}
      {(onDownload || onCopyCode) && <div className="flex gap-2">{onDownload && <button type="button" onClick={onDownload} className="h-8 appearance-none rounded-md border border-border bg-transparent px-3 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Download</button>}{onCopyCode && <button type="button" onClick={copy} className="h-8 appearance-none rounded-md border border-border bg-transparent px-3 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{copied ? "Copied" : "Copy code"}</button>}</div>}
    </div>
  );
});
ReturnLabelCard.displayName = "ReturnLabelCard";
