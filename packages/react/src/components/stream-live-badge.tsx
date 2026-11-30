import * as React from "react";
import { StatusBadge } from "./status-badge";
import { compactCount } from "./video-utils";

export interface StreamLiveBadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  live?: boolean;
  viewers?: number;
  /** Text when not live. */
  offlineLabel?: string;
}

/** Live badge with a pulsing dot and viewer count. Offline shows a neutral label. */
const StreamLiveBadge = React.forwardRef<HTMLSpanElement, StreamLiveBadgeProps>(({ live = true, viewers, offlineLabel = "Offline", ...props }, ref) => {
  if (!live) return <StatusBadge ref={ref} status="neutral" hideDot {...props}>{offlineLabel}</StatusBadge>;
  return (
    <StatusBadge ref={ref} status="danger" pulse {...props}>
      Live{viewers !== undefined && <span className="tabular-nums" aria-label={`${viewers} watching`}> · {compactCount(viewers)} watching</span>}
    </StatusBadge>
  );
});
StreamLiveBadge.displayName = "StreamLiveBadge";

export { StreamLiveBadge };
