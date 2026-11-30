"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { AlertTriangleIcon, XIcon } from "../lib/icons";
import { Button } from "./button";

export type ExceptionKind = "delay" | "damage" | "address" | "customs";

export interface ShipmentExceptionBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  kind?: ExceptionKind;
  shipmentCode?: string;
  detail?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  onDismiss?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const KIND_COPY: Record<ExceptionKind, { title: string; primary: string; secondary: string }> = {
  delay: { title: "Delivery delayed", primary: "Notify recipient", secondary: "View timeline" },
  damage: { title: "Damage reported", primary: "Start a claim", secondary: "View photos" },
  address: { title: "Address issue", primary: "Fix address", secondary: "Contact recipient" },
  customs: { title: "Held at customs", primary: "Upload documents", secondary: "View requirements" },
};

const ShipmentExceptionBanner = React.forwardRef<HTMLDivElement, ShipmentExceptionBannerProps>(
  ({
    kind = "delay",
    shipmentCode = "SH-77231",
    detail,
    primaryLabel,
    secondaryLabel,
    onPrimary,
    onSecondary,
    onDismiss,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();
    const [visible, setVisible] = React.useState(true);
    const copy = KIND_COPY[kind];

    return (
      <AnimatePresence initial={false}>
        {visible ? (
          <motion.div
            ref={ref}
            role="alert"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduce ? { duration: 0 } : SPRING}
            className="w-full max-w-2xl overflow-hidden"
          >
            <div className={cn("flex items-start gap-3 rounded-2xl border border-destructive/40 bg-destructive/[0.05] p-4", className)} {...props}>
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                <AlertTriangleIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold tracking-tight">
                  {copy.title} <span className="font-normal text-muted-foreground">- {shipmentCode}</span>
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">{detail ?? "The carrier flagged this shipment 6 hours ago. Acting now usually keeps the delivery date."}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="sm" variant="destructive" onClick={onPrimary}>{primaryLabel ?? copy.primary}</Button>
                  <Button size="sm" variant="ghost" onClick={onSecondary}>{secondaryLabel ?? copy.secondary}</Button>
                </div>
              </div>
              <button
                type="button"
                aria-label="Dismiss exception"
                onClick={() => { setVisible(false); onDismiss?.(); }}
                className="shrink-0 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    );
  }
);
ShipmentExceptionBanner.displayName = "ShipmentExceptionBanner";

export { ShipmentExceptionBanner };
