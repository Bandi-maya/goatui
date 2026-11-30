"use client";
import * as React from "react";
import { MobileBottomSheet, type MobileBottomSheetProps } from "./mobile-bottom-sheet";
import { Button } from "./button";

export interface PermissionPromptSheetProps extends Omit<MobileBottomSheetProps, "title" | "children" | "snapPoints"> {
  /** What is being asked for, for example "Notifications". */
  permission: string;
  /** Why the app needs it. */
  reason: string;
  icon?: React.ReactNode;
  /** Short list of what the user gets. */
  benefits?: string[];
  allowLabel?: string;
  denyLabel?: string;
  onAllow: () => void;
  onDeny?: () => void;
}

/** Pre-permission sheet: explain the request first, then let the user allow or decline. Either button closes it. */
const PermissionPromptSheet = React.forwardRef<HTMLDivElement, PermissionPromptSheetProps>(
  ({ permission, reason, icon, benefits, allowLabel = "Allow", denyLabel = "Not now", onAllow, onDeny, onOpenChange, ...props }, ref) => (
    <MobileBottomSheet ref={ref} title={`Allow ${permission}?`} snapPoints={[75, 95]} onOpenChange={onOpenChange} {...props}>
      <div className="grid gap-4">
        {icon ? <div aria-hidden className="grid size-12 place-items-center rounded-2xl bg-muted">{icon}</div> : null}
        <p className="text-muted-foreground">{reason}</p>
        {benefits?.length ? (
          <ul className="grid gap-1.5">
            {benefits.map((b) => <li key={b} className="flex gap-2"><span aria-hidden className="text-primary">✓</span>{b}</li>)}
          </ul>
        ) : null}
        <div className="grid gap-2">
          <Button onClick={() => { onAllow(); onOpenChange(false); }}>{allowLabel}</Button>
          <Button variant="ghost" onClick={() => { onDeny?.(); onOpenChange(false); }}>{denyLabel}</Button>
        </div>
      </div>
    </MobileBottomSheet>
  )
);
PermissionPromptSheet.displayName = "PermissionPromptSheet";
export { PermissionPromptSheet };
