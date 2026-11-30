"use client";
import * as React from "react";
import { MobileBottomSheet, type MobileBottomSheetProps } from "./mobile-bottom-sheet";

export interface ShareTarget {
  id: string;
  label: string;
  icon: React.ReactNode;
  onSelect?: () => void;
}

export interface ShareActionsSheetProps extends Omit<MobileBottomSheetProps, "children" | "snapPoints"> {
  targets: ShareTarget[];
  /** Link shown with a copy button. Leave out to hide it. */
  link?: string;
  copyLabel?: string;
  copiedLabel?: string;
  onLinkCopy?: (link: string) => void;
}

/** Bottom sheet with a grid of share targets and an optional copy-link row. Choosing a target closes the sheet. */
const ShareActionsSheet = React.forwardRef<HTMLDivElement, ShareActionsSheetProps>(
  ({ targets, link, copyLabel = "Copy link", copiedLabel = "Copied", onLinkCopy, onOpenChange, ...props }, ref) => {
    const [copied, setCopied] = React.useState(false);
    return (
      <MobileBottomSheet ref={ref} snapPoints={[65]} onOpenChange={onOpenChange} {...props}>
        <ul className="grid grid-cols-4 gap-3">
          {targets.map((t) => (
            <li key={t.id}>
              <button type="button" onClick={() => { t.onSelect?.(); onOpenChange(false); }} className="flex w-full flex-col items-center gap-1.5 rounded-lg p-1 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span aria-hidden className="grid size-12 place-items-center rounded-full bg-muted text-lg">{t.icon}</span>
                {t.label}
              </button>
            </li>
          ))}
        </ul>
        {link ? (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-border p-2">
            <span className="min-w-0 flex-1 truncate px-1 text-muted-foreground">{link}</span>
            <button type="button" onClick={() => { onLinkCopy?.(link); void navigator.clipboard?.writeText(link)?.catch(() => {}); setCopied(true); }} className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {copied ? copiedLabel : copyLabel}
            </button>
            <span role="status" className="sr-only">{copied ? copiedLabel : ""}</span>
          </div>
        ) : null}
      </MobileBottomSheet>
    );
  }
);
ShareActionsSheet.displayName = "ShareActionsSheet";
export { ShareActionsSheet };
