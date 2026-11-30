"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CameraIcon, CheckIcon, PenLineIcon, XIcon } from "../lib/icons";
import { Button } from "./button";
import { Input } from "./input";

export interface DeliveryProofCaptureCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "onChange"> {
  orderCode?: string;
  onCapturePhoto?: () => void;
  onCaptureSignature?: () => void;
  onSubmit?: (proof: { hasPhoto: boolean; hasSignature: boolean; recipient: string }) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DeliveryProofCaptureCard = React.forwardRef<HTMLDivElement, DeliveryProofCaptureCardProps>(
  ({ orderCode = "LD-4821", onCapturePhoto, onCaptureSignature, onSubmit, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [hasPhoto, setHasPhoto] = React.useState(false);
    const [hasSignature, setHasSignature] = React.useState(false);
    const [recipient, setRecipient] = React.useState("");
    const ready = (hasPhoto || hasSignature) && recipient.trim().length > 0;

    const slot = (
      testid: string,
      filled: boolean,
      icon: React.ReactNode,
      label: string,
      filledLabel: string,
      onClick: () => void
    ) => (
      <button
        type="button"
        data-testid={testid}
        aria-pressed={filled}
        onClick={onClick}
        className={cn(
          "flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-5 text-xs font-medium transition-colors",
          filled ? "border-success/50 bg-success/[0.06] text-success" : "border-dashed border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
        )}
      >
        {filled ? <CheckIcon className="h-5 w-5" /> : icon}
        {filled ? filledLabel : label}
      </button>
    );

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <p className="text-sm font-semibold tracking-tight">Proof of delivery</p>
        <p className="text-xs text-muted-foreground">Order {orderCode}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {slot("pod-photo", hasPhoto, <CameraIcon className="h-5 w-5" />, "Add photo", "Photo added", () => { setHasPhoto(true); onCapturePhoto?.(); })}
          {slot("pod-signature", hasSignature, <PenLineIcon className="h-5 w-5" />, "Add signature", "Signed", () => { setHasSignature(true); onCaptureSignature?.(); })}
        </div>
        <label htmlFor="pod-recipient" className="mt-3 block text-xs font-medium text-muted-foreground">Received by</label>
        <Input
          id="pod-recipient"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="Recipient name"
          className="mt-1"
        />
        <AnimatePresence>
          {ready ? (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-2 flex items-center gap-1 text-xs text-success"
            >
              <CheckIcon className="h-3.5 w-3.5" /> Ready to submit
            </motion.p>
          ) : null}
        </AnimatePresence>
        <Button
          className="mt-3 w-full"
          disabled={!ready}
          onClick={() => onSubmit?.({ hasPhoto, hasSignature, recipient: recipient.trim() })}
        >
          Submit proof
        </Button>
      </div>
    );
  }
);
DeliveryProofCaptureCard.displayName = "DeliveryProofCaptureCard";

export { DeliveryProofCaptureCard };
