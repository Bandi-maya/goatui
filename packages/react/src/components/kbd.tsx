import * as React from "react";
import { cn } from "../lib/utils";

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  /** Key combo. Each entry gets its own kbd, joined by the separator. Wins over children. */
  keys?: string[];
  /** Text between keys. Default "+". */
  separator?: string;
  size?: "sm" | "md";
}

const keyCls = "inline-flex items-center justify-center rounded border border-border bg-muted px-1.5 font-mono font-medium text-foreground shadow-[0_1px_0_0_var(--border,currentColor)]";
const sizes = { sm: "min-h-5 min-w-5 text-[10px]", md: "min-h-6 min-w-6 text-xs" } as const;

/** Keyboard key. Pass children for one key or keys for a combo such as Ctrl + K. */
export const Kbd = React.forwardRef<HTMLElement, KbdProps>(({ keys, separator = "+", size = "md", className, children, ...props }, ref) => {
  if (keys && keys.length > 0) {
    return (
      <span ref={ref as React.Ref<HTMLSpanElement>} className={cn("inline-flex items-center gap-1", className)} {...(props as React.HTMLAttributes<HTMLSpanElement>)}>
        {keys.map((k, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span aria-hidden="true" className="text-xs text-muted-foreground">{separator}</span>}
            <kbd className={cn(keyCls, sizes[size])}>{k}</kbd>
          </React.Fragment>
        ))}
      </span>
    );
  }
  return <kbd ref={ref} className={cn(keyCls, sizes[size], className)} {...props}>{children}</kbd>;
});
Kbd.displayName = "Kbd";
