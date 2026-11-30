import * as React from "react";
import { cn } from "../lib/utils";

export interface LogoItem {
  name: string;
  /** Image URL. When omitted the name is shown as text. */
  src?: string;
  href?: string;
}

export interface LogoCloudProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  logos: readonly LogoItem[];
  title?: string;
  /** Render logos in the muted colour until hovered. */
  muted?: boolean;
}

/** "Trusted by" row. Logos are images with alt text, or a wordmark fallback. */
const LogoCloud = React.forwardRef<HTMLDivElement, LogoCloudProps>(({ logos, title, muted = true, className, ...props }, ref) => (
  <div ref={ref} className={cn("text-center", className)} {...props}>
    {title && <p className="mb-5 text-xs font-medium uppercase tracking-wider text-muted-foreground">{title}</p>}
    <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
      {logos.map((l) => {
        const inner = l.src ? (
          <img src={l.src} alt={l.name} loading="lazy" className="h-7 w-auto" />
        ) : (
          <span className="text-base font-semibold tracking-tight">{l.name}</span>
        );
        return (
          <li key={l.name} className={cn("transition-opacity", muted ? "opacity-60 hover:opacity-100" : "")}>
            {l.href ? (
              <a href={l.href} className="inline-flex min-h-8 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {inner}
              </a>
            ) : (
              inner
            )}
          </li>
        );
      })}
    </ul>
  </div>
));
LogoCloud.displayName = "LogoCloud";

export { LogoCloud };
