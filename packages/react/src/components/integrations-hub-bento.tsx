"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE } from "./bento-shared";

export interface IntegrationsHubBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  /** Eight integration names around the hub. */
  integrations?: string[];
  hubLabel?: string;
  hint?: React.ReactNode;
}

const HUB_POS = [
  { x: 16.6, y: 16.6 },
  { x: 50, y: 16.6 },
  { x: 83.3, y: 16.6 },
  { x: 16.6, y: 50 },
  { x: 83.3, y: 50 },
  { x: 16.6, y: 83.3 },
  { x: 50, y: 83.3 },
  { x: 83.3, y: 83.3 },
];

/** Integrations hub bento: chips around a hub; hovering one lights its link. */
const IntegrationsHubBento = React.forwardRef<HTMLElement, IntegrationsHubBentoProps>(
  ({ integrations = ["Gmail", "Calendar", "Drive", "Slack", "Linear", "Notion", "GitHub", "Figma"], hubLabel = "GOAT", hint = "Hover an integration - its link to the hub lights up.", className, ...props }, ref) => {
    const [active, setActive] = React.useState<number | null>(null);
    return (
      <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Integrations hub bento" {...props}>
        <div className={cn(BENTO_TILE, "relative mx-auto max-w-md p-4")}>
          <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
            {HUB_POS.map((pos, i) => (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={pos.x}
                y2={pos.y}
                className={active === i ? "stroke-primary" : "stroke-border"}
                strokeWidth={active === i ? 0.9 : 0.5}
                style={{ transition: "stroke 200ms" }}
              />
            ))}
          </svg>
          <div className="relative grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }, (_, cell) => {
              if (cell === 4) {
                return (
                  <div key="hub" className="flex h-16 flex-col items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-center">
                    <span className="text-xs font-bold text-foreground">{active === null ? hubLabel : integrations[active]}</span>
                    <span className="text-[9px] text-muted-foreground">{active === null ? "hub" : "connected"}</span>
                  </div>
                );
              }
              const chipIdx = cell < 4 ? cell : cell - 1;
              return (
                <button
                  key={integrations[chipIdx]}
                  type="button"
                  onMouseEnter={() => setActive(chipIdx)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(chipIdx)}
                  onBlur={() => setActive(null)}
                  className={cn(
                    "flex h-16 items-center justify-center rounded-md border text-[11px] font-semibold transition-colors",
                    active === chipIdx ? "border-primary/50 bg-primary/10 text-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"
                  )}
                >
                  {integrations[chipIdx]}
                </button>
              );
            })}
          </div>
        </div>
        {hint != null && <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p>}
      </section>
    );
  }
);
IntegrationsHubBento.displayName = "IntegrationsHubBento";

export { IntegrationsHubBento };
