"use client";

import * as React from "react";
import { ModalShell, modalBtnGhost, modalBtnPrimary } from "../lib/modal-core";

export interface SessionTimeoutModalProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Seconds before onExpire runs. Resets each time the modal opens. */
  seconds?: number;
  onStay: () => void;
  onExpire: () => void;
  title?: string;
  stayLabel?: string;
  leaveLabel?: string;
  className?: string;
}

/** Warns before a session ends. Counts down aloud for screen readers every 10 seconds, then calls onExpire. */
function SessionTimeoutModal({ open, onOpenChange, seconds = 60, onStay, onExpire, title = "Still there?", stayLabel = "Stay signed in", leaveLabel = "Sign out", className }: SessionTimeoutModalProps) {
  const [left, setLeft] = React.useState(seconds);
  const expire = React.useRef(onExpire);
  expire.current = onExpire;
  React.useEffect(() => {
    if (!open) return;
    setLeft(seconds);
    const t = setInterval(() => setLeft((n) => n - 1), 1000);
    return () => clearInterval(t);
  }, [open, seconds]);
  React.useEffect(() => {
    if (open && left <= 0) expire.current();
  }, [open, left]);
  const shown = Math.max(left, 0);
  return (
    <ModalShell open={open} onOpenChange={onOpenChange ?? (() => {})} role="alertdialog" locked showClose={false} title={title} description={<span>You will be signed out in <b data-testid="timeout-left">{shown}</b> seconds.</span>} className={className}>
      <p className="sr-only" aria-live="polite">{shown % 10 === 0 ? `${shown} seconds left` : ""}</p>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
        <div className="h-full bg-primary transition-[width] duration-1000 ease-linear" style={{ width: `${(shown / seconds) * 100}%` }} />
      </div>
      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button type="button" className={modalBtnGhost} onClick={onExpire}>{leaveLabel}</button>
        <button type="button" className={modalBtnPrimary} onClick={onStay}>{stayLabel}</button>
      </div>
    </ModalShell>
  );
}
SessionTimeoutModal.displayName = "SessionTimeoutModal";

export { SessionTimeoutModal };
