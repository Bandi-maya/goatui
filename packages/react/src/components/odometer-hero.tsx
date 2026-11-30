"use client";
import * as React from "react";
import { Hero, type HeroProps } from "./hero";
import { Odometer } from "./odometer";

export interface OdometerHeroProps extends Omit<HeroProps, "footer"> {
  /** Number the odometer rolls to. */
  value: number;
  /** Label under the number. */
  valueLabel: string;
  /** Start from zero and roll when scrolled into view. */
  rollOnView?: boolean;
}

/** Hero with a rolling headline number. With rollOnView the digits start at zero and roll when visible. */
const OdometerHero = React.forwardRef<HTMLElement, OdometerHeroProps>(({ value, valueLabel, rollOnView = true, ...props }, ref) => {
  const inner = React.useRef<HTMLElement | null>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLElement);
  const [shown, setShown] = React.useState(() => !rollOnView || typeof IntersectionObserver === "undefined");
  React.useEffect(() => {
    if (shown || !inner.current) return;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setShown(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(inner.current);
    return () => io.disconnect();
  }, [shown]);
  return (
    <Hero
      ref={inner}
      footer={
        <div>
          <Odometer value={shown ? value : 0} className="text-6xl font-extrabold text-primary" />
          <p className="mt-2 text-sm text-muted-foreground">{valueLabel}</p>
        </div>
      }
      {...props}
    />
  );
});
OdometerHero.displayName = "OdometerHero";
export { OdometerHero };
