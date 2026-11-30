"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NoShowFeeNoticeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAcknowledge"> {
  feeLabel?: string;
  policy?: string;
  onAcknowledge?: (acknowledged: boolean) => void;
}

const NoShowFeeNotice = React.forwardRef<HTMLDivElement, NoShowFeeNoticeProps>(
  (
    {
      className,
      feeLabel = "Rs 300 no-show fee",
      policy = "Missing the appointment without cancelling charges the deposit as a fee. Cancel or move the slot free of charge up to 24 hours before.",
      onAcknowledge,
      ...props
    },
    ref
  ) => {
    const [ack, setAck] = React.useState(false);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-warning/40 bg-warning/5 p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="block text-sm font-medium text-foreground">{feeLabel}</span>
        <p className="mt-1 text-xs text-muted-foreground">{policy}</p>
        <label className="mt-2 flex cursor-pointer items-center gap-2 text-xs text-foreground">
          <input
            type="checkbox"
            checked={ack}
            onChange={(e) => {
              setAck(e.target.checked);
              onAcknowledge?.(e.target.checked);
            }}
            className="h-3.5 w-3.5 accent-current"
          />
          I understand the no-show policy
        </label>
      </div>
    );
  }
);
NoShowFeeNotice.displayName = "NoShowFeeNotice";

export { NoShowFeeNotice };
