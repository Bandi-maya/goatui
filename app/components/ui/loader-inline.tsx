import * as React from "react"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface LoaderInlineProps extends React.HTMLAttributes<HTMLSpanElement> {
  label?: string;
  size?: "sm" | "default";
}

// Spinner + label pair for buttons and inline busy states ("Saving...").
// Inherits currentColor, so it picks up the button's own text color and works
// on filled, outline and ghost buttons without extra props. The arc uses the
// same dash trick as ArcSpinner, scaled down to text size.
const LoaderInline = React.forwardRef<HTMLSpanElement, LoaderInlineProps>((
  { className, label = "Loading", size = "default", ...props },
  ref
) => {
  const px = size === "sm" ? 12 : 14;
  return (
    <span
      ref={ref}
      role="status"
      aria-live="polite"
      className={clsx(
        "inline-flex select-none items-center gap-1.5",
        size === "sm" ? "text-xs" : "text-sm",
        className
      )}
      {...props}
    >
      <svg
        aria-hidden
        width={px}
        height={px}
        viewBox="0 0 24 24"
        className="animate-spin"
        style={{ animationDuration: "0.8s" }}
      >
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3.5" />
        <circle
          cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="3.5"
          strokeLinecap="round" strokeDasharray="42 60"
        />
      </svg>
      <span className="font-medium">{label}</span>
    </span>
  );
});
LoaderInline.displayName = "LoaderInline";

export { LoaderInline };

export default function LoaderInlineDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-2.5 sm:gap-3">
      <button className="inline-flex items-center rounded-full bg-[hsl(var(--primary))] px-4 py-2 text-sm font-semibold text-[hsl(var(--primary-foreground))]">
        <LoaderInline label="Saving" />
      </button>
      <button className="inline-flex items-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-2 text-sm font-semibold text-[hsl(var(--foreground))]">
        <LoaderInline label="Uploading" size="sm" />
      </button>
      <span className="text-[hsl(var(--muted-foreground))]">
        <LoaderInline label="Syncing" size="sm" />
      </span>
    </div>
  );
}
