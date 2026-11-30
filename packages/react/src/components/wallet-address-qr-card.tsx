"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { AlertTriangleIcon, CheckIcon, CopyIcon } from "../lib/icons";

export interface WalletAddressQrCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  asset?: string;
  network?: string;
  address?: string;
  onCopy?: (address: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const QR_CELLS = [
  "1110101", "1010001", "1110111", "0101010", "1101111", "0010100", "1110011",
];

function truncate(address: string): string {
  return address.length > 16 ? `${address.slice(0, 8)}...${address.slice(-6)}` : address;
}

const WalletAddressQrCard = React.forwardRef<HTMLDivElement, WalletAddressQrCardProps>(
  ({ asset = "BTC", network = "Bitcoin", address = "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh", onCopy, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [copied, setCopied] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn("flex w-full max-w-[260px] flex-col items-center rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <span className="flex items-center gap-1.5 text-sm font-semibold">
          {asset} receive address
          <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-muted-foreground">{network}</span>
        </span>
        <motion.div
          initial={reduce ? false : { scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={SPRING}
          className="mt-3 rounded-xl border border-border bg-card p-2"
          role="img"
          aria-label={`QR code for ${asset} address`}
        >
          <svg width="112" height="112" viewBox="0 0 7 7" shapeRendering="crispEdges">
            {QR_CELLS.map((row, y) =>
              row.split("").map((cell, x) =>
                cell === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" className="fill-foreground" /> : null
              )
            )}
          </svg>
        </motion.div>
        <button
          type="button"
          onClick={() => {
            setCopied(true);
            onCopy?.(address);
          }}
          aria-label="Copy wallet address"
          className="mt-3 flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 font-mono text-[11px] transition-colors hover:bg-muted/70"
        >
          {truncate(address)}
          {copied ? <CheckIcon className="h-3 w-3 text-success" /> : <CopyIcon className="h-3 w-3 text-muted-foreground" />}
        </button>
        <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-warning/10 px-3 py-2 text-[10px] leading-relaxed text-warning">
          <AlertTriangleIcon className="mt-0.5 h-3 w-3 shrink-0" />
          Send only {asset} on the {network} network. Other assets or networks are lost forever.
        </p>
      </div>
    );
  }
);
WalletAddressQrCard.displayName = "WalletAddressQrCard";

export { WalletAddressQrCard };
