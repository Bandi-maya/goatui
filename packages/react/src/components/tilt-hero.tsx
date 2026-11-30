import * as React from "react";
import { Hero, type HeroProps } from "./hero";
import { TiltWrap, type TiltWrapProps } from "./tilt-wrap";

export interface TiltHeroProps extends Omit<HeroProps, "footer"> {
  /** Content of the tilting card, such as a product screenshot. */
  media: React.ReactNode;
  tilt?: Pick<TiltWrapProps, "maxTilt" | "scale" | "glare" | "disabled">;
}

/** Hero with a media card that tilts toward the pointer. */
const TiltHero = React.forwardRef<HTMLElement, TiltHeroProps>(({ media, tilt, ...props }, ref) => (
  <Hero
    ref={ref}
    footer={
      <TiltWrap glare className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-border bg-card shadow-lg" {...tilt}>
        {media}
      </TiltWrap>
    }
    {...props}
  />
));
TiltHero.displayName = "TiltHero";
export { TiltHero };
