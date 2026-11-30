import * as React from "react";
import { cn } from "../lib/utils";

export interface LoadingSpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "ring" | "dots" | "bars" | "pulse";
  size?: "sm" | "md" | "lg";
  /** Announced to screen readers. Default "Loading". */
  label?: string;
}

const px = { sm: 16, md: 24, lg: 40 } as const;

/** Loading indicator in four looks. Motion stops for reduced motion; the status text stays. */
export const LoadingSpinner = React.forwardRef<HTMLSpanElement, LoadingSpinnerProps>(({ variant = "ring", size = "md", label = "Loading", className, ...props }, ref) => {
  const s = px[size];
  let body: React.ReactNode;
  if (variant === "ring") {
    body = (
      <svg aria-hidden="true" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="animate-spin motion-reduce:animate-none">
        <circle cx="12" cy="12" r="9" strokeOpacity=".25" />
        <path d="M12 3a9 9 0 0 1 9 9" strokeLinecap="round" />
      </svg>
    );
  } else if (variant === "dots") {
    body = (
      <span aria-hidden="true" className="flex items-center gap-1" style={{ height: s }}>
        {[0, 1, 2].map((i) => (
          <span key={i} className="animate-bounce rounded-full bg-current motion-reduce:animate-none" style={{ width: s / 4, height: s / 4, animationDelay: `${i * 120}ms` }} />
        ))}
      </span>
    );
  } else if (variant === "bars") {
    body = (
      <span aria-hidden="true" className="flex items-center gap-0.5" style={{ height: s }}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="animate-pulse rounded-sm bg-current motion-reduce:animate-none" style={{ width: s / 8, height: i % 2 ? "100%" : "60%", animationDelay: `${i * 150}ms` }} />
        ))}
      </span>
    );
  } else {
    body = <span aria-hidden="true" className="animate-ping rounded-full bg-current opacity-60 motion-reduce:animate-none" style={{ width: s, height: s }} />;
  }
  return (
    <span ref={ref} role="status" data-variant={variant} className={cn("inline-flex items-center justify-center text-primary", className)} {...props}>
      {body}
      <span className="sr-only">{label}</span>
    </span>
  );
});
LoadingSpinner.displayName = "LoadingSpinner";
