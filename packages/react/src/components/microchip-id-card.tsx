"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface MicrochipIdCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  petName?: string;
  chipId?: string;
  registry?: string;
  implantedOn?: string;
  onCopy?: (chipId: string) => void;
}

/** Microchip ID card: chip number, registry and a copy action. */
export const MicrochipIdCard = React.forwardRef<HTMLDivElement, MicrochipIdCardProps>(function MicrochipIdCard(
  { className, petName = "Bruno", chipId = "981 020 004 521 337", registry = "PetSure India", implantedOn = "Mar 2023", onCopy, ...props }, ref
) {
  const [copied, setCopied] = React.useState(false);
  const copy = () => {
    onCopy?.(chipId);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(chipId.replace(/\s/g, "")).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Microchip · {petName}</p>
      <p className="mt-1.5 break-words font-mono text-lg font-semibold tracking-wide text-foreground">{chipId}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{registry} · implanted {implantedOn}</p>
      <button type="button" onClick={copy} aria-label={`Copy microchip ID for ${petName}`} className={cn("mt-3 flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
        {copied && <TickIcon size={11} />}
        {copied ? "Copied" : "Copy chip ID"}
      </button>
    </div>
  );
});
