import type { ComponentDoc, PropRow } from "./components-data";

const cls: PropRow = { name: "className", type: "string", default: "-", description: "Merged last, so overrides win." };
const tone: PropRow = { name: "tone", type: '"primary" | "accent" | "foreground" | "muted-foreground" | "success" | "warning" | "destructive"', default: '"primary"', description: "Token colour of the effect." };
const animated: PropRow = { name: "animated", type: "boolean", default: "true", description: "Set false to freeze the motion." };
const heroBase: PropRow[] = [
  { name: "title", type: "ReactNode", default: "-", description: "Headline." },
  { name: "eyebrow", type: "ReactNode", default: "-", description: "Small line above the headline." },
  { name: "description", type: "ReactNode", default: "-", description: "Supporting paragraph." },
  { name: "actions", type: "ReactNode", default: "-", description: "Buttons or links under the description." },
  { name: "align", type: '"center" | "start"', default: '"center"', description: "Text alignment." },
];

export const GALLERY_DOCS: ComponentDoc[] = [
  {
    slug: "aurora-background",
    name: "AuroraBackground",
    description: "Soft drifting colour wash behind content. The decorative layer is hidden from assistive tech.",
    usage: `import { AuroraBackground } from "@goatui/react";\n\n<AuroraBackground className="h-64 grid place-items-center">Hello</AuroraBackground>`,
    propsTitle: "AuroraBackground",
    props: [
      { name: "tones", type: "[GoatTone, GoatTone, GoatTone]", default: '["primary","accent","success"]', description: "Token tones for the three blobs." },
      { name: "blur", type: "number", default: "60", description: "Blur radius in px." },
      animated,
      cls,
    ],
  },
  {
    slug: "grid-background",
    name: "GridBackground",
    description: "Line grid, dot field or plus-sign field that fades toward the edges.",
    usage: `import { GridBackground } from "@goatui/react";\n\n<GridBackground pattern="dots" size={24} className="h-64" />`,
    propsTitle: "GridBackground",
    props: [
      { name: "pattern", type: '"lines" | "dots" | "plus"', default: '"lines"', description: "Pattern drawn." },
      { name: "size", type: "number", default: "32", description: "Cell size in px." },
      { name: "fade", type: "boolean", default: "true", description: "Fade the pattern toward the edges." },
      cls,
    ],
  },
  {
    slug: "beams-background",
    name: "BeamsBackground",
    description: "Vertical light beams that sweep down the surface. Placement is seeded, so output is stable.",
    usage: `import { BeamsBackground } from "@goatui/react";\n\n<BeamsBackground count={9} className="h-64" />`,
    propsTitle: "BeamsBackground",
    props: [
      { name: "count", type: "number", default: "9", description: "Number of beams." },
      { name: "seed", type: "number", default: "7", description: "Same seed gives the same layout." },
      tone,
      animated,
      cls,
    ],
  },
  {
    slug: "starfield-background",
    name: "StarfieldBackground",
    description: "Scattered twinkling stars from a seeded generator.",
    usage: `import { StarfieldBackground } from "@goatui/react";\n\n<StarfieldBackground count={80} className="h-64" />`,
    propsTitle: "StarfieldBackground",
    props: [
      { name: "count", type: "number", default: "80", description: "Number of stars." },
      { name: "seed", type: "number", default: "11", description: "Same seed gives the same sky." },
      { name: "twinkle", type: "boolean", default: "true", description: "Animate opacity." },
      cls,
    ],
  },
  {
    slug: "spotlight-background",
    name: "SpotlightBackground",
    description: "Radial light that follows the pointer across the surface.",
    usage: `import { SpotlightBackground } from "@goatui/react";\n\n<SpotlightBackground className="h-64" radius={320} />`,
    propsTitle: "SpotlightBackground",
    props: [
      tone,
      { name: "radius", type: "number", default: "320", description: "Light radius in px." },
      { name: "follow", type: "boolean", default: "true", description: "Follow the pointer. When false the light rests at origin." },
      { name: "origin", type: "{ x: number; y: number }", default: "{ x: 50, y: 30 }", description: "Resting position in percent." },
      cls,
    ],
  },
  {
    slug: "wave-background",
    name: "WaveBackground",
    description: "Layered sine waves along the bottom edge.",
    usage: `import { WaveBackground } from "@goatui/react";\n\n<WaveBackground layers={3} className="h-64" />`,
    propsTitle: "WaveBackground",
    props: [{ name: "layers", type: "number", default: "3", description: "Stacked wave layers." }, tone, animated, cls],
  },
  {
    slug: "magnetic-wrap",
    name: "MagneticWrap",
    description: "Child leans toward the pointer while hovered, then springs back. Disabled under reduced motion.",
    usage: `import { MagneticWrap, Button } from "@goatui/react";\n\n<MagneticWrap strength={0.3}><Button>Hover me</Button></MagneticWrap>`,
    propsTitle: "MagneticWrap",
    props: [
      { name: "strength", type: "number", default: "0.3", description: "Fraction of the pointer offset the child follows." },
      { name: "disabled", type: "boolean", default: "false", description: "Turn the effect off." },
      cls,
    ],
  },
  {
    slug: "tilt-wrap",
    name: "TiltWrap",
    description: "3D tilt that follows the pointer, with optional glare.",
    usage: `import { TiltWrap } from "@goatui/react";\n\n<TiltWrap maxTilt={10} glare className="rounded-xl border p-6">Card</TiltWrap>`,
    propsTitle: "TiltWrap",
    props: [
      { name: "maxTilt", type: "number", default: "10", description: "Maximum tilt in degrees." },
      { name: "scale", type: "number", default: "1.02", description: "Scale while hovered." },
      { name: "glare", type: "boolean", default: "false", description: "Add a moving sheen." },
      { name: "disabled", type: "boolean", default: "false", description: "Turn the effect off." },
      cls,
    ],
  },
  {
    slug: "reveal-on-scroll",
    name: "RevealOnScroll",
    description: "Fades content in when it scrolls into view. Content shows immediately when IntersectionObserver is missing.",
    usage: `import { RevealOnScroll } from "@goatui/react";\n\n<RevealOnScroll direction="up" delay={100}><p>Hello</p></RevealOnScroll>`,
    propsTitle: "RevealOnScroll",
    props: [
      { name: "direction", type: '"up" | "down" | "left" | "right" | "none"', default: '"up"', description: "Where the content enters from." },
      { name: "distance", type: "number", default: "24", description: "Travel in px." },
      { name: "delay", type: "number", default: "0", description: "Delay in ms." },
      { name: "once", type: "boolean", default: "true", description: "Reveal once or on every entry." },
      { name: "threshold", type: "number", default: "0.15", description: "Visible fraction required." },
      cls,
    ],
  },
  {
    slug: "scroll-progress",
    name: "ScrollProgress",
    description: "Thin bar that fills as the page, or a given container, scrolls.",
    usage: `import { ScrollProgress } from "@goatui/react";\n\n<ScrollProgress position="top" />`,
    propsTitle: "ScrollProgress",
    props: [
      { name: "target", type: "RefObject<HTMLElement>", default: "page", description: "Scroll container to track." },
      { name: "position", type: '"top" | "bottom"', default: '"top"', description: "Edge the bar sits on." },
      { name: "thickness", type: "number", default: "3", description: "Bar height in px." },
      { name: "fixed", type: "boolean", default: "true", description: "Pin to the viewport." },
      cls,
    ],
  },
  {
    slug: "parallax-float",
    name: "ParallaxFloat",
    description: "Child drifts vertically at a different rate than the page scroll.",
    usage: `import { ParallaxFloat } from "@goatui/react";\n\n<ParallaxFloat speed={60}><img src="/a.png" alt="" /></ParallaxFloat>`,
    propsTitle: "ParallaxFloat",
    props: [{ name: "speed", type: "number", default: "60", description: "Travel in px across the pass. Negative reverses." }, cls],
  },
  {
    slug: "hero",
    name: "Hero",
    description: "Base hero section: eyebrow, headline, description, actions and footer. Every hero variant composes it.",
    usage: `import { Hero, Button } from "@goatui/react";\n\n<Hero title="Ship faster" description="Copy and paste." actions={<Button>Start</Button>} />`,
    propsTitle: "Hero",
    props: [...heroBase, { name: "footer", type: "ReactNode", default: "-", description: "Content under the actions." }, { name: "headingLevel", type: "1 | 2 | 3", default: "1", description: "Heading element for the title." }, { name: "background", type: "ReactNode", default: "-", description: "Layer rendered behind the content." }, cls],
  },
  {
    slug: "split-hero",
    name: "SplitHero",
    description: "Copy on one side, media on the other. Stacks on small screens.",
    usage: `import { SplitHero } from "@goatui/react";\n\n<SplitHero title="Split" media={<img src="/a.png" alt="" />} />`,
    propsTitle: "SplitHero",
    props: [
      { name: "title", type: "ReactNode", default: "-", description: "Headline." },
      { name: "media", type: "ReactNode", default: "-", description: "Node shown beside the copy." },
      { name: "mediaSide", type: '"start" | "end"', default: '"end"', description: "Side the media sits on." },
      { name: "eyebrow / description / actions", type: "ReactNode", default: "-", description: "Optional copy slots." },
    ],
  },
  {
    slug: "mesh-gradient-background",
    name: "MeshGradientBackground",
    description: "Static mesh of overlapping radial colour spots. No animation, so it is cheap on every device.",
    usage: `import { MeshGradientBackground } from "@goatui/react";\n\n<MeshGradientBackground tones={["primary", "accent"]} className="h-64" />`,
    propsTitle: "MeshGradientBackground",
    props: [
      { name: "tones", type: "GoatTone[]", default: '["primary","accent","success"]', description: "One radial spot per tone, up to five." },
      { name: "intensity", type: "number", default: "0.35", description: "Spot opacity, 0 to 1." },
      cls,
    ],
  },
  {
    slug: "pulse-rings-background",
    name: "PulseRingsBackground",
    description: "Concentric rings that expand from the centre like a sonar.",
    usage: `import { PulseRingsBackground } from "@goatui/react";\n\n<PulseRingsBackground rings={4} className="h-64" />`,
    propsTitle: "PulseRingsBackground",
    props: [{ name: "rings", type: "number", default: "4", description: "Ring count." }, { name: "period", type: "number", default: "6", description: "Seconds for one ring to expand." }, tone, animated, cls],
  },
  {
    slug: "snowfall-background",
    name: "SnowfallBackground",
    description: "Slow falling flakes from a seeded generator.",
    usage: `import { SnowfallBackground } from "@goatui/react";\n\n<SnowfallBackground count={40} className="h-64" />`,
    propsTitle: "SnowfallBackground",
    props: [
      { name: "count", type: "number", default: "40", description: "Flake count." },
      { name: "seed", type: "number", default: "5", description: "Same seed gives the same layout." },
      { name: "minDuration", type: "number", default: "8", description: "Fastest fall time in seconds." },
      animated,
      cls,
    ],
  },
  {
    slug: "stripes-background",
    name: "StripesBackground",
    description: "Repeating diagonal stripes.",
    usage: `import { StripesBackground } from "@goatui/react";

<StripesBackground angle={45} className="h-64" />`,
    propsTitle: "StripesBackground",
    props: [
      { name: "angle", type: "number", default: "45", description: "Stripe angle in degrees." },
      { name: "width", type: "number", default: "2", description: "Stripe width in px." },
      { name: "gap", type: "number", default: "14", description: "Gap between stripes in px." },
      { name: "intensity", type: "number", default: "0.08", description: "Stripe opacity, 0 to 1." },
      { name: "tone", type: "GoatTone", default: "\"foreground\"", description: "Token colour." },
      cls,
    ],
  },
  {
    slug: "sunburst-background",
    name: "SunburstBackground",
    description: "Rays fanning out from a point, drawn with one conic gradient.",
    usage: `import { SunburstBackground } from "@goatui/react";

<SunburstBackground rays={16} className="h-64" />`,
    propsTitle: "SunburstBackground",
    props: [
      { name: "rays", type: "number", default: "16", description: "Number of rays." },
      { name: "origin", type: "{ x: number; y: number }", default: "{ x: 50, y: 100 }", description: "Ray origin in percent." },
      { name: "animated", type: "boolean", default: "false", description: "Rotate slowly." },
      { name: "tone", type: "GoatTone", default: "\"primary\"", description: "Token colour." },
      cls,
    ],
  },
  {
    slug: "bokeh-background",
    name: "BokehBackground",
    description: "Soft out-of-focus discs that drift. Placement is seeded.",
    usage: `import { BokehBackground } from "@goatui/react";

<BokehBackground count={14} className="h-64" />`,
    propsTitle: "BokehBackground",
    props: [
      { name: "count", type: "number", default: "14", description: "Disc count." },
      { name: "seed", type: "number", default: "3", description: "Same seed gives the same layout." },
      { name: "tones", type: "GoatTone[]", default: "[\"primary\",\"accent\"]", description: "Tones cycled across discs." },
      { name: "animated", type: "boolean", default: "true", description: "Drift the discs." },
      cls,
    ],
  },
  {
    slug: "noise-background",
    name: "NoiseBackground",
    description: "Film-grain texture over the surface.",
    usage: `import { NoiseBackground } from "@goatui/react";

<NoiseBackground opacity={0.18} className="h-64" />`,
    propsTitle: "NoiseBackground",
    props: [
      { name: "opacity", type: "number", default: "0.18", description: "Grain opacity, 0 to 1." },
      { name: "frequency", type: "number", default: "0.8", description: "Noise base frequency. Higher is finer." },
      cls,
    ],
  },
  {
    slug: "corner-brackets-background",
    name: "CornerBracketsBackground",
    description: "Four viewfinder-style corner brackets.",
    usage: `import { CornerBracketsBackground } from "@goatui/react";

<CornerBracketsBackground className="h-64" />`,
    propsTitle: "CornerBracketsBackground",
    props: [
      { name: "length", type: "number", default: "24", description: "Arm length in px." },
      { name: "inset", type: "number", default: "12", description: "Inset from the edge in px." },
      { name: "thickness", type: "number", default: "1", description: "Line thickness in px." },
      cls,
    ],
  },
  {
    slug: "flip-reveal-card",
    name: "FlipRevealCard",
    description: "Card that flips to show a second face. A button toggles it, so it works from the keyboard.",
    usage: `import { FlipRevealCard } from "@goatui/react";

<FlipRevealCard front="Front" back="Back" />`,
    propsTitle: "FlipRevealCard",
    props: [
      { name: "front", type: "ReactNode", default: "-", description: "Front face." },
      { name: "back", type: "ReactNode", default: "-", description: "Back face." },
      { name: "flipped", type: "boolean", default: "-", description: "Controlled state." },
      { name: "defaultFlipped", type: "boolean", default: "false", description: "Initial state." },
      { name: "onFlippedChange", type: "(flipped: boolean) => void", default: "-", description: "Called on change." },
      { name: "flipOnHover", type: "boolean", default: "false", description: "Also flip on hover." },
      cls,
    ],
  },
  {
    slug: "copy-chip",
    name: "CopyChip",
    description: "Chip that copies its value on click and confirms with a short label.",
    usage: `import { CopyChip } from "@goatui/react";

<CopyChip value="npm i @goatui/react" />`,
    propsTitle: "CopyChip",
    props: [
      { name: "value", type: "string", default: "-", description: "Text copied to the clipboard." },
      { name: "copiedLabel", type: "string", default: "\"Copied\"", description: "Confirmation label." },
      { name: "resetAfter", type: "number", default: "1500", description: "Confirmation time in ms." },
      { name: "onCopied", type: "(value: string) => void", default: "-", description: "Called after a successful copy." },
      cls,
    ],
  },
  {
    slug: "dismiss-chip",
    name: "DismissChip",
    description: "Chip you can drag sideways to dismiss, or close with its button.",
    usage: `import { DismissChip } from "@goatui/react";

<DismissChip onDismiss={remove}>Design</DismissChip>`,
    propsTitle: "DismissChip",
    props: [
      { name: "onDismiss", type: "() => void", default: "-", description: "Called on drag past the threshold or button press." },
      { name: "threshold", type: "number", default: "80", description: "Drag distance in px that dismisses." },
      { name: "dismissLabel", type: "string", default: "\"Dismiss\"", description: "Accessible label for the close button." },
      cls,
    ],
  },
  {
    slug: "scroll-spy-dots",
    name: "ScrollSpyDots",
    description: "Dot navigation that highlights the section in view and scrolls to a section on click.",
    usage: `import { ScrollSpyDots } from "@goatui/react";

<ScrollSpyDots items={[{ id: "intro", label: "Intro" }]} />`,
    propsTitle: "ScrollSpyDots",
    props: [
      { name: "items", type: "{ id: string; label: string }[]", default: "-", description: "Sections to track, by element id." },
      { name: "active", type: "string", default: "-", description: "Controlled active id." },
      { name: "onActiveChange", type: "(id: string) => void", default: "-", description: "Called when the active id changes." },
      { name: "orientation", type: "\"vertical\" | \"horizontal\"", default: "\"vertical\"", description: "Dot layout." },
      cls,
    ],
  },
  {
    slug: "hover-preview-list",
    name: "HoverPreviewList",
    description: "List where hovering or focusing a row shows its preview beside the list.",
    usage: `import { HoverPreviewList } from "@goatui/react";

<HoverPreviewList items={[{ id: "1", title: "One", preview: "Details" }]} />`,
    propsTitle: "HoverPreviewList",
    props: [
      { name: "items", type: "{ id: string; title: ReactNode; preview: ReactNode }[]", default: "-", description: "Rows and their previews." },
      { name: "previewSide", type: "\"end\" | \"bottom\"", default: "\"end\"", description: "Preview pane position." },
      { name: "onSelect", type: "(id: string) => void", default: "-", description: "Called on row click." },
      cls,
    ],
  },
  {
    slug: "sticky-stack-cards",
    name: "StickyStackCards",
    description: "Cards that stack as the page scrolls. Pure CSS sticky, no scroll listeners.",
    usage: `import { StickyStackCards } from "@goatui/react";

<StickyStackCards cards={[<p>One</p>, <p>Two</p>]} />`,
    propsTitle: "StickyStackCards",
    props: [
      { name: "cards", type: "ReactNode[]", default: "-", description: "One node per card." },
      { name: "top", type: "number", default: "24", description: "Stick offset in px." },
      { name: "step", type: "number", default: "16", description: "Extra offset per card." },
      cls,
    ],
  },
  {
    slug: "pricing-section",
    name: "PricingSection",
    description: "Plan grid with a monthly and yearly switch.",
    usage: `import { PricingSection } from "@goatui/react";

<PricingSection plans={plans} yearlyNote="Save 17%" onSelectPlan={(plan, interval) => checkout(plan, interval)} />`,
    propsTitle: "PricingSection",
    props: [
      { name: "plans", type: "PricingPlan[]", default: "-", description: "Plans with monthly and yearly prices." },
      { name: "interval", type: "\"monthly\" | \"yearly\"", default: "-", description: "Controlled interval." },
      { name: "defaultInterval", type: "\"monthly\" | \"yearly\"", default: "\"monthly\"", description: "Initial interval." },
      { name: "onIntervalChange", type: "(interval) => void", default: "-", description: "Called on switch." },
      { name: "currency", type: "string", default: "\"$\"", description: "Symbol before numeric prices." },
      { name: "yearlyNote", type: "string", default: "-", description: "Text beside the yearly option." },
      { name: "onSelectPlan", type: "(plan, interval) => void", default: "-", description: "Called on a plan button." },
      cls,
    ],
  },
  {
    slug: "testimonial-grid",
    name: "TestimonialGrid",
    description: "Responsive grid of testimonials.",
    usage: `import { TestimonialGrid } from "@goatui/react";

<TestimonialGrid testimonials={[{ id: "1", quote: "Great", author: "A B" }]} />`,
    propsTitle: "TestimonialGrid",
    props: [
      { name: "testimonials", type: "(TestimonialQuoteProps & { id: string })[]", default: "-", description: "Items to show." },
      { name: "columns", type: "1 | 2 | 3", default: "3", description: "Columns from md up." },
      cls,
    ],
  },
  {
    slug: "stat-tile",
    name: "StatTile",
    description: "Single metric with an optional change indicator that is readable without colour.",
    usage: `import { StatTile } from "@goatui/react";

<StatTile label="Revenue" value="$4.2k" delta={12} deltaLabel="vs last month" />`,
    propsTitle: "StatTile",
    props: [
      { name: "label", type: "string", default: "-", description: "Metric name." },
      { name: "value", type: "ReactNode", default: "-", description: "Metric value." },
      { name: "delta", type: "number", default: "-", description: "Change in percent. Sign sets colour and arrow." },
      { name: "deltaLabel", type: "string", default: "-", description: "Text after the delta." },
      { name: "icon", type: "ReactNode", default: "-", description: "Decorative icon." },
      cls,
    ],
  },
  {
    slug: "stats-row",
    name: "StatsRow",
    description: "Row of headline numbers built as a description list.",
    usage: `import { StatsRow } from "@goatui/react";

<StatsRow stats={[{ label: "Users", value: "12k" }, { label: "Uptime", value: "99.9%" }]} />`,
    propsTitle: "StatsRow",
    props: [
      { name: "stats", type: "{ label: string; value: ReactNode }[]", default: "-", description: "Numbers to show." },
      { name: "variant", type: "\"divided\" | \"plain\"", default: "\"divided\"", description: "Rules between stats or none." },
      cls,
    ],
  },
  {
    slug: "feature-card",
    name: "FeatureCard",
    description: "One product feature: icon, title and a short description. The title is the link when href is set.",
    usage: `import { FeatureCard } from "@goatui/react";

<FeatureCard title="Themeable" description="Eight themes from tokens." href="/docs/package/theming" />`,
    propsTitle: "FeatureCard",
    props: [
      { name: "title", type: "string", default: "-", description: "Feature name." },
      { name: "description", type: "string", default: "-", description: "Short description." },
      { name: "icon", type: "ReactNode", default: "-", description: "Decorative icon." },
      { name: "href", type: "string", default: "-", description: "Makes the whole card a link." },
      cls,
    ],
  },
  {
    slug: "point-sphere",
    name: "PointSphere",
    description: "Canvas sphere of points that turns slowly. Reduced motion draws one still frame.",
    usage: `import { PointSphere } from "@goatui/react";

<PointSphere count={400} label="Rotating globe" className="w-64" />`,
    propsTitle: "PointSphere",
    props: [
      { name: "count", type: "number", default: "400", description: "Points on the sphere." },
      { name: "dotSize", type: "number", default: "1.6", description: "Dot radius in px." },
      { name: "period", type: "number", default: "24", description: "Seconds per turn." },
      { name: "colorToken", type: "string", default: "\"primary\"", description: "--goat-* token name for the dots." },
      { name: "label", type: "string", default: "-", description: "Accessible description. Without it the canvas is hidden from assistive tech." },
      { name: "animated", type: "boolean", default: "true", description: "Set false for a still frame." },
      cls,
    ],
  },
  {
    slug: "field-dots",
    name: "FieldDots",
    description: "Dot grid that swells near the pointer. Reduced motion keeps the dots still.",
    usage: `import { FieldDots } from "@goatui/react";

<FieldDots className="h-64">Move the pointer</FieldDots>`,
    propsTitle: "FieldDots",
    props: [
      { name: "spacing", type: "number", default: "24", description: "Grid spacing in px." },
      { name: "dotSize", type: "number", default: "1.4", description: "Dot radius in px." },
      { name: "radius", type: "number", default: "110", description: "Pointer influence radius in px." },
      { name: "colorToken", type: "string", default: "\"foreground\"", description: "--goat-* token name for resting dots." },
      cls,
    ],
  },
  {
    slug: "particles-background",
    name: "ParticlesBackground",
    description: "Canvas of drifting particles joined by faint lines. Reduced motion draws one still frame.",
    usage: `import { ParticlesBackground } from "@goatui/react";

<ParticlesBackground count={50} className="h-64" />`,
    propsTitle: "ParticlesBackground",
    props: [
      { name: "count", type: "number", default: "50", description: "Particle count." },
      { name: "seed", type: "number", default: "21", description: "Same seed gives the same start." },
      { name: "linkDistance", type: "number", default: "110", description: "Link particles closer than this. 0 turns lines off." },
      { name: "speed", type: "number", default: "14", description: "Drift in px per second." },
      { name: "colorToken", type: "string", default: "\"primary\"", description: "--goat-* token name." },
      cls,
    ],
  },
  {
    slug: "scroll-velocity-skew",
    name: "ScrollVelocitySkew",
    description: "Content leans in the scroll direction while the page scrolls fast. Off under reduced motion.",
    usage: `import { ScrollVelocitySkew } from "@goatui/react";

<ScrollVelocitySkew maxSkew={8}><h2>Scroll me</h2></ScrollVelocitySkew>`,
    propsTitle: "ScrollVelocitySkew",
    props: [
      { name: "maxSkew", type: "number", default: "8", description: "Maximum skew in degrees." },
      cls,
    ],
  },
  {
    slug: "swipe-actions-row",
    name: "SwipeActionsRow",
    description: "List row that reveals actions when dragged left. A More actions toggle does the same from the keyboard.",
    usage: `import { SwipeActionsRow } from "@goatui/react";

<SwipeActionsRow actions={[{ id: "del", label: "Delete", tone: "destructive", onSelect: remove }]}>Message</SwipeActionsRow>`,
    propsTitle: "SwipeActionsRow",
    props: [
      { name: "actions", type: "{ id: string; label: string; onSelect: () => void; tone?: \"default\" | \"destructive\" }[]", default: "-", description: "Actions behind the row." },
      { name: "open", type: "boolean", default: "-", description: "Controlled state." },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Initial state." },
      { name: "onOpenChange", type: "(open: boolean) => void", default: "-", description: "Called on change." },
      { name: "actionWidth", type: "number", default: "76", description: "Width of each action in px." },
      cls,
    ],
  },
  {
    slug: "magnetic-hero",
    name: "MagneticHero",
    description: "Hero whose headline words lean toward the pointer. The headline stays one accessible heading.",
    usage: `import { MagneticHero } from "@goatui/react";

<MagneticHero words={["Interfaces", "that", "lean"]} />`,
    propsTitle: "MagneticHero",
    props: [
      { name: "words", type: "string[]", default: "-", description: "Headline words." },
      { name: "radius", type: "number", default: "160", description: "Pointer distance in px that triggers a lean." },
      { name: "pull", type: "number", default: "14", description: "Maximum lean in px." },
      { name: "description / actions", type: "ReactNode", default: "-", description: "Hero copy slots." },
      cls,
    ],
  },
  {
    slug: "orbit-hero",
    name: "OrbitHero",
    description: "Hero with chips orbiting under the copy. Items stay upright and the ring freezes under reduced motion.",
    usage: `import { OrbitHero } from "@goatui/react";

<OrbitHero title="Orbit" items={[{ id: "a", label: "Buttons" }]} />`,
    propsTitle: "OrbitHero",
    props: [
      { name: "items", type: "{ id: string; label: string; icon?: ReactNode }[]", default: "-", description: "Items on the ring." },
      { name: "radius", type: "number", default: "110", description: "Orbit radius in px." },
      { name: "period", type: "number", default: "40", description: "Seconds per revolution." },
      cls,
    ],
  },
  {
    slug: "swap-hero",
    name: "SwapHero",
    description: "Headline whose second line swaps through phrases. Pauses on hover and focus, still under reduced motion.",
    usage: `import { SwapHero } from "@goatui/react";

<SwapHero lead="Design faster" phrases={["with tokens", "with themes"]} />`,
    propsTitle: "SwapHero",
    props: [
      { name: "lead", type: "string", default: "-", description: "Static first line." },
      { name: "phrases", type: "string[]", default: "-", description: "Phrases that swap." },
      { name: "interval", type: "number", default: "2400", description: "Ms per phrase." },
      cls,
    ],
  },
  {
    slug: "tilt-hero",
    name: "TiltHero",
    description: "Hero with a media card that tilts toward the pointer.",
    usage: `import { TiltHero } from "@goatui/react";

<TiltHero title="Product" media={<img src="/app.png" alt="App" />} />`,
    propsTitle: "TiltHero",
    props: [
      { name: "media", type: "ReactNode", default: "-", description: "Content of the tilting card." },
      { name: "tilt", type: "{ maxTilt, scale, glare, disabled }", default: "-", description: "Forwarded to TiltWrap." },
      cls,
    ],
  },
  {
    slug: "sticker-hero",
    name: "StickerHero",
    description: "Hero with draggable stickers around the copy. A reset button puts them back.",
    usage: `import { StickerHero } from "@goatui/react";

<StickerHero title="Make it yours" stickers={[{ id: "a", label: "Hi", x: 10, y: 20 }]} />`,
    propsTitle: "StickerHero",
    props: [
      { name: "stickers", type: "{ id: string; label: string; x: number; y: number; rotate?: number }[]", default: "-", description: "Stickers; x and y are percent of the hero." },
      { name: "resetLabel", type: "string", default: "\"Reset stickers\"", description: "Reset button label." },
      cls,
    ],
  },
  {
    slug: "curtain-hero",
    name: "CurtainHero",
    description: "Hero with a before and after curtain. The divider is a native range input.",
    usage: `import { CurtainHero } from "@goatui/react";

<CurtainHero title="Before and after" before={<img src="/a.png" alt="" />} after={<img src="/b.png" alt="" />} />`,
    propsTitle: "CurtainHero",
    props: [
      { name: "before", type: "ReactNode", default: "-", description: "Layer left of the divider." },
      { name: "after", type: "ReactNode", default: "-", description: "Layer right of the divider." },
      { name: "position", type: "number", default: "-", description: "Controlled position, 0 to 100." },
      { name: "defaultPosition", type: "number", default: "50", description: "Initial position." },
      { name: "onPositionChange", type: "(position: number) => void", default: "-", description: "Called on change." },
      { name: "sliderLabel", type: "string", default: "\"Reveal position\"", description: "Accessible name." },
      cls,
    ],
  },
  {
    slug: "odometer",
    name: "Odometer",
    description: "Rolling digit counter. The real number is exposed through aria-label.",
    usage: `import { Odometer } from "@goatui/react";

<Odometer value={12840} className="text-5xl" />`,
    propsTitle: "Odometer",
    props: [
      { name: "value", type: "number", default: "-", description: "Number shown. Floored, never negative." },
      { name: "minDigits", type: "number", default: "1", description: "Pad with zeros to this many digits." },
      { name: "grouped", type: "boolean", default: "true", description: "Thousands separators." },
      { name: "duration", type: "number", default: "700", description: "Roll time in ms." },
      cls,
    ],
  },
  {
    slug: "odometer-hero",
    name: "OdometerHero",
    description: "Hero with a rolling headline number that rolls from zero when scrolled into view.",
    usage: `import { OdometerHero } from "@goatui/react";

<OdometerHero title="Shipped" value={12840} valueLabel="components copied" />`,
    propsTitle: "OdometerHero",
    props: [
      { name: "value", type: "number", default: "-", description: "Number to roll to." },
      { name: "valueLabel", type: "string", default: "-", description: "Label under the number." },
      { name: "rollOnView", type: "boolean", default: "true", description: "Start at zero and roll when visible." },
      cls,
    ],
  },
  {
    slug: "ripple-hero",
    name: "RippleHero",
    description: "Hero over a dot grid that ripples outward from where you click. Still under reduced motion.",
    usage: `import { RippleHero } from "@goatui/react";

<RippleHero title="Click anywhere" />`,
    propsTitle: "RippleHero",
    props: [
      { name: "cols", type: "number", default: "16", description: "Dot columns." },
      { name: "rows", type: "number", default: "8", description: "Dot rows." },
      cls,
    ],
  },
  {
    slug: "seat-pricing",
    name: "SeatPricing",
    description: "Volume pricing. A range input picks the team size, the matching rate band lights up and the total updates.",
    usage: `import { SeatPricing } from "@goatui/react";

<SeatPricing bands={[{ from: 1, to: 10, rate: 12 }, { from: 11, to: 50, rate: 9 }]} />`,
    propsTitle: "SeatPricing",
    props: [
      { name: "bands", type: "SeatBand[]", default: "-", description: "Bands with from, to and rate per seat." },
      { name: "seats / defaultSeats", type: "number", default: "first band start", description: "Controlled or initial seats." },
      { name: "onSeatsChange", type: "(seats: number) => void", default: "-", description: "Called on slide." },
      { name: "currency", type: "string", default: "\"$\"", description: "Currency symbol." },
      { name: "label", type: "string", default: "\"Team size\"", description: "Slider label." },
      cls,
    ],
  },
  {
    slug: "expand-pricing",
    name: "ExpandPricing",
    description: "Plan cards in a row. The open card grows and shows its features. Header buttons carry aria-expanded.",
    usage: `import { ExpandPricing } from "@goatui/react";

<ExpandPricing plans={plans} onChoose={(p) => buy(p.id)} />`,
    propsTitle: "ExpandPricing",
    props: [
      { name: "plans", type: "PricingPlanData[]", default: "-", description: "Plans: id, name, monthly, yearly, description, features." },
      { name: "currency", type: "string", default: "\"$\"", description: "Currency symbol." },
      { name: "value / defaultValue", type: "string", default: "first plan", description: "Open plan id." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on open." },
      { name: "openOnHover", type: "boolean", default: "true", description: "Open on pointer enter." },
      { name: "onChoose", type: "(plan) => void", default: "-", description: "Called by the plan button." },
      { name: "ctaLabel", type: "(plan) => string", default: "Choose {name}", description: "Button label." },
      cls,
    ],
  },
  {
    slug: "deck-pricing",
    name: "DeckPricing",
    description: "Tabs bring one plan card to the front of a stacked deck. Left and right arrows move between tabs.",
    usage: `import { DeckPricing } from "@goatui/react";

<DeckPricing plans={plans} />`,
    propsTitle: "DeckPricing",
    props: [
      { name: "plans", type: "PricingPlanData[]", default: "-", description: "Plans: id, name, monthly, yearly, description, features." },
      { name: "currency", type: "string", default: "\"$\"", description: "Currency symbol." },
      { name: "value / defaultValue", type: "string", default: "first plan", description: "Active plan id." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on change." },
      { name: "onChoose", type: "(plan) => void", default: "-", description: "Called by the plan button." },
      cls,
    ],
  },
  {
    slug: "usage-pricing",
    name: "UsagePricing",
    description: "Usage calculator. One slider per meter, a base price and a live total with a breakdown.",
    usage: `import { UsagePricing } from "@goatui/react";

<UsagePricing base={9} meters={meters} />`,
    propsTitle: "UsagePricing",
    props: [
      { name: "meters", type: "UsageMeter[]", default: "-", description: "id, label, unit, min, max, step, included, rate, defaultValue." },
      { name: "base", type: "number", default: "0", description: "Flat monthly base." },
      { name: "currency", type: "string", default: "\"$\"", description: "Currency symbol." },
      { name: "onChange", type: "({ values, total }) => void", default: "-", description: "Called on slide." },
      cls,
    ],
  },
  {
    slug: "lit-pricing",
    name: "LitPricing",
    description: "PricingCard whose border glows where the pointer is. No glow under reduced motion.",
    usage: `import { LitPricing } from "@goatui/react";

<LitPricing name="Pro" price="$19" features={["A", "B"]} />`,
    propsTitle: "LitPricing",
    props: [
      { name: "radius", type: "number", default: "180", description: "Glow radius in px." },
      { name: "...PricingCardProps", type: "-", default: "-", description: "name, price, period, features, featured, onCtaClick and the rest." },
      cls,
    ],
  },
  {
    slug: "morph-pricing",
    name: "MorphPricing",
    description: "A radiogroup of plans above one panel. The price counts to the new value and the features swap.",
    usage: `import { MorphPricing } from "@goatui/react";

<MorphPricing plans={plans} />`,
    propsTitle: "MorphPricing",
    props: [
      { name: "plans", type: "PricingPlanData[]", default: "-", description: "Plans: id, name, monthly, yearly, description, features." },
      { name: "currency", type: "string", default: "\"$\"", description: "Currency symbol." },
      { name: "value / defaultValue", type: "string", default: "first plan", description: "Selected plan id." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on change." },
      { name: "onChoose", type: "(plan) => void", default: "-", description: "Called by the panel button." },
      cls,
    ],
  },
  {
    slug: "flip-pricing",
    name: "FlipPricing",
    description: "Plan cards that flip from monthly to yearly pricing. The hidden face is aria-hidden and not focusable.",
    usage: `import { FlipPricing } from "@goatui/react";

<FlipPricing plans={plans} />`,
    propsTitle: "FlipPricing",
    props: [
      { name: "plans", type: "PricingPlanData[]", default: "-", description: "Plans: id, name, monthly, yearly, description, features." },
      { name: "currency", type: "string", default: "\"$\"", description: "Currency symbol." },
      { name: "yearly / defaultYearly", type: "boolean", default: "false", description: "Show the yearly face." },
      { name: "onYearlyChange", type: "(yearly: boolean) => void", default: "-", description: "Called on toggle." },
      { name: "onChoose", type: "(plan, yearly) => void", default: "-", description: "Called by a face button." },
      cls,
    ],
  },
  {
    slug: "receipt-pricing",
    name: "ReceiptPricing",
    description: "Add-on checkboxes next to an itemised receipt that updates as you tick them.",
    usage: `import { ReceiptPricing } from "@goatui/react";

<ReceiptPricing planName="Pro" planPrice={19} addons={addons} />`,
    propsTitle: "ReceiptPricing",
    props: [
      { name: "planName", type: "string", default: "-", description: "Base plan name." },
      { name: "planPrice", type: "number", default: "-", description: "Base monthly price." },
      { name: "addons", type: "ReceiptAddon[]", default: "-", description: "id, label, price." },
      { name: "selected / defaultSelected", type: "string[]", default: "[]", description: "Ticked add-on ids." },
      { name: "onSelectedChange", type: "(ids: string[]) => void", default: "-", description: "Called on tick." },
      { name: "onCheckout", type: "({ ids, total }) => void", default: "-", description: "Called by the button." },
      { name: "currency / receiptTitle / checkoutLabel", type: "string", default: "-", description: "Text options." },
      cls,
    ],
  },
  {
    slug: "compare-table",
    name: "CompareTable",
    description: "Feature by plan table. Column headers are toggle buttons that highlight their column.",
    usage: `import { CompareTable } from "@goatui/react";

<CompareTable columns={columns} rows={rows} />`,
    propsTitle: "CompareTable",
    props: [
      { name: "columns", type: "CompareColumn[]", default: "-", description: "id, name, price." },
      { name: "rows", type: "CompareRow[]", default: "-", description: "feature and values (true, false or text per column)." },
      { name: "value / defaultValue", type: "string", default: "first column", description: "Highlighted column id." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on header click." },
      { name: "label", type: "string", default: "\"Plan comparison\"", description: "Region name." },
      cls,
    ],
  },
];
