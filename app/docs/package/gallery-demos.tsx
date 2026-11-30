"use client";

import * as React from "react";
import {
  AnnouncementHero, AuroraBackground, AuroraHero, AvatarStackHero, BeamsBackground, BokehBackground, Button, ChipMarqueeHero, ClockFooter, CommandPaletteHero, CompareTable, CopyChip, CornerBracketsBackground, CountUp, CursorSpotlight, CursorTrail, CurtainHero, DeckPricing, DisclosureFooter, DismissChip, DualToneHero, ExpandPricing, FeatureCard, FeatureGrid, FieldDots, FlipPricing, FlipRevealCard, FocusFooter, GridBackground, GridOrbHero, Hero, HoverPreviewList, LaunchFooter, LitPricing, LogoCloud, LogoCloudHero, LongPressConfirm, MagneticHero, MagneticWrap, MeshGradientBackground, MorphPricing, NewsletterFooter, NoiseBackground, Odometer, OdometerHero, OrbitHero, PanelHero, ParallaxFloat, ParticlesBackground, ParticlesHero, PointSphere, PrefsFooter, PricingCard, PricingSection, PulseRingsBackground, ReceiptPricing, ReorderList, RetroGridHero, RevealOnScroll, RibbonFooter, RippleHero, RipplePress, RotatingWordHero, ScrollProgress, ScrollSpyDots, ScrollVelocitySkew, SeatPricing, SiteFooter, SlideFooter, SnowfallBackground, SplitHero, SpotlightBackground, SpotlightHero, StarfieldBackground, StarryHero, StatTile, StatsRow, StatusFooter, StickerHero, StickyStackCards, StripesBackground, SunburstBackground, SwapHero, SwipeActionsRow, TerminalHero, TestimonialGrid, TestimonialQuote, TiltHero, TiltWrap, TypingHero, UsagePricing, WaveBackground, WaveHero, WordmarkFooter,
} from "@goatui/react";

const box = "grid h-56 w-full place-items-center rounded-lg border border-border text-sm font-medium text-foreground";
const heroCls = "rounded-lg border border-border py-10 sm:py-12";

export const GALLERY_DEMOS: Record<string, () => React.ReactElement> = {
  "aurora-background": () => <AuroraBackground className={box}>Aurora</AuroraBackground>,
  "grid-background": () => (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      {(["lines", "dots", "plus"] as const).map((p) => (
        <GridBackground key={p} pattern={p} size={22} className={box}>{p}</GridBackground>
      ))}
    </div>
  ),
  "beams-background": () => <BeamsBackground className={box}>Beams</BeamsBackground>,
  "starfield-background": () => <StarfieldBackground className={box}>Stars</StarfieldBackground>,
  "spotlight-background": () => <SpotlightBackground className={box}>Move the pointer</SpotlightBackground>,
  "wave-background": () => <WaveBackground className={box}>Waves</WaveBackground>,
  "cursor-spotlight": () => <CursorSpotlight className="w-full p-10 text-center text-sm">Hover this card</CursorSpotlight>,
  "magnetic-wrap": () => <MagneticWrap><Button>Hover me</Button></MagneticWrap>,
  "tilt-wrap": () => <TiltWrap glare className="w-64 rounded-xl border border-border bg-card p-8 text-center text-sm">Tilt me</TiltWrap>,
  "reveal-on-scroll": () => <RevealOnScroll className="rounded-lg border border-border bg-card p-6 text-sm">Revealed on scroll</RevealOnScroll>,
  "count-up": () => <CountUp value={12840} prefix="$" className="text-4xl font-extrabold text-foreground" />,
  "ripple-press": () => <RipplePress className="rounded-md"><Button variant="secondary">Press me</Button></RipplePress>,
  "scroll-progress": () => (
    <div className="relative h-32 w-full overflow-hidden rounded-lg border border-border text-sm text-muted-foreground">
      <ScrollProgress fixed={false} />
      <p className="p-4">The bar tracks the page scroll. Scroll this page to see it fill.</p>
    </div>
  ),
  "parallax-float": () => <ParallaxFloat speed={20} className="rounded-lg border border-border bg-card p-6 text-sm">Drifts while you scroll</ParallaxFloat>,
  hero: () => <Hero className={heroCls} title="Ship faster" description="Copy and paste components." actions={<Button>Start</Button>} headingLevel={2} />,
  "aurora-hero": () => <AuroraHero className={heroCls} title="Aurora" description="Soft colour behind the headline." headingLevel={2} />,
  "spotlight-hero": () => <SpotlightHero className={heroCls} title="Spotlight" description="Light follows the pointer." headingLevel={2} />,
  "rotating-word-hero": () => <RotatingWordHero className={heroCls} prefix="Build" words={["faster", "cleaner", "calmer"]} suffix="today" headingLevel={2} />,
  "typing-hero": () => <TypingHero className={heroCls} text="Design that types itself" headingLevel={2} />,
  "announcement-hero": () => <AnnouncementHero className={heroCls} announcement="New: eight themes" announcementHref="/docs/package/theming" title="GoatUI" headingLevel={2} />,
  "split-hero": () => <SplitHero className="py-8" title="Split layout" description="Copy beside media." media={<div className="grid h-40 place-items-center text-sm text-muted-foreground">media</div>} />,
  "logo-cloud-hero": () => <LogoCloudHero className={heroCls} title="Trusted" headingLevel={2} logos={[{ name: "Acme" }, { name: "Globex" }, { name: "Initech" }]} />,
  "terminal-hero": () => <TerminalHero className={heroCls} title="Install" headingLevel={2} lines={[{ text: "npm i @goatui/react" }, { text: "added 1 package", kind: "output" }]} />,
  "mesh-gradient-background": () => <MeshGradientBackground className={box}>Mesh</MeshGradientBackground>,
  "pulse-rings-background": () => <PulseRingsBackground className={box}>Rings</PulseRingsBackground>,
  "snowfall-background": () => <SnowfallBackground className={box}>Snow</SnowfallBackground>,
  "cursor-trail": () => <CursorTrail className={box}>Move the pointer here</CursorTrail>,
  "wave-hero": () => <WaveHero className={heroCls} title="Waves" headingLevel={2} />,
  "starry-hero": () => <StarryHero className={heroCls} title="Starry" headingLevel={2} />,
  "avatar-stack-hero": () => <AvatarStackHero className={heroCls} title="Loved by makers" headingLevel={2} people={[{ name: "Priya Nair" }, { name: "Sam Cole" }, { name: "Asha Rao" }, { name: "Dev Rao" }]} proof="Loved by 2,400 makers" />,
  "stripes-background": () => <StripesBackground className={box}>Stripes</StripesBackground>,
  "sunburst-background": () => <SunburstBackground className={box}>Sunburst</SunburstBackground>,
  "bokeh-background": () => <BokehBackground className={box}>Bokeh</BokehBackground>,
  "noise-background": () => <NoiseBackground className={box}>Grain</NoiseBackground>,
  "corner-brackets-background": () => <CornerBracketsBackground className={box}>Frame</CornerBracketsBackground>,
  "flip-reveal-card": () => <FlipRevealCard front="Hover or press to flip" back="The other side" />,
  "long-press-confirm": () => <LongPressConfirm onConfirm={() => undefined}>Hold to confirm</LongPressConfirm>,
  "copy-chip": () => <CopyChip value="npm i @goatui/react" />,
  "dismiss-chip": () => <DismissChip onDismiss={() => undefined}>Drag me away</DismissChip>,
  "scroll-spy-dots": () => <ScrollSpyDots orientation="horizontal" items={[{ id: "a", label: "First" }, { id: "b", label: "Second" }, { id: "c", label: "Third" }]} active="a" />,
  "hover-preview-list": () => <HoverPreviewList className="w-full" items={[{ id: "1", title: "Buttons", preview: "Eight variants." }, { id: "2", title: "Inputs", preview: "Token-driven error state." }, { id: "3", title: "Heroes", preview: "Composed from one base." }]} />,
  "reorder-list": () => <ReorderDemo />,
  "sticky-stack-cards": () => <StickyStackCards className="w-full" cards={["One", "Two", "Three"]} />,
  "retro-grid-hero": () => <RetroGridHero className={heroCls} title="Retro" headingLevel={2} />,
  "dual-tone-hero": () => <DualToneHero className={heroCls} lead="Build" accent="faster" headingLevel={2} />,
  "panel-hero": () => <PanelHero className={heroCls} title="Product" headingLevel={2} panel={<div className="grid h-32 place-items-center text-sm text-muted-foreground">panel</div>} />,
  "grid-orb-hero": () => <GridOrbHero className={heroCls} title="Grid and orb" headingLevel={2} />,
  "site-footer": () => <SiteFooter className="w-full" brand={<b>GoatUI</b>} columns={[{ title: "Product", links: [{ label: "Docs", href: "/docs/package" }, { label: "Components", href: "/docs/package/components" }] }, { title: "Company", links: [{ label: "About", href: "/about" }] }]} legal="(c) 2026 GoatUI" />,
  "newsletter-footer": () => <NewsletterFooter className="w-full" description="Monthly notes on new components." onSubscribe={() => undefined} columns={[{ title: "Product", links: [{ label: "Docs", href: "/docs/package" }] }]} legal="(c) 2026 GoatUI" />,
  "pricing-card": () => <PricingCard className="w-72" name="Pro" price="$12" period="/ month" description="For small teams" features={["Unlimited projects", "Eight themes", "Priority support"]} featured />,
  "pricing-section": () => <PricingSection className="w-full" yearlyNote="Save 17%" plans={[{ id: "free", name: "Free", price: { monthly: "Free", yearly: "Free" }, features: ["Core components"] }, { id: "pro", name: "Pro", price: { monthly: 12, yearly: 120 }, features: ["Everything in Free", "Priority support"], featured: true }]} />,
  "testimonial-quote": () => <TestimonialQuote className="w-80" quote="Dropped straight into our app with no setup." author="Priya Nair" role="Designer, Studio North" rating={5} />,
  "testimonial-grid": () => <TestimonialGrid className="w-full" columns={2} testimonials={[{ id: "1", quote: "Clean and fast.", author: "Sam Cole", role: "Engineer" }, { id: "2", quote: "Themes just work.", author: "Asha Rao", role: "Founder", rating: 5 }]} />,
  "stat-tile": () => <StatTile className="w-56" label="Revenue" value="$4.2k" delta={12} deltaLabel="vs last month" />,
  "stats-row": () => <StatsRow className="w-full" stats={[{ label: "Components", value: "140+" }, { label: "Themes", value: "8" }, { label: "Runtime deps", value: "0" }]} />,
  "feature-card": () => <FeatureCard className="w-72" icon={<span>*</span>} title="Themeable" description="Eight themes switch from tokens." href="/docs/package/theming" />,
  "feature-grid": () => <FeatureGrid className="w-full" columns={2} features={[{ id: "a", title: "Typed", description: "Strict types, no any." }, { id: "b", title: "Accessible", description: "Focus rings and ARIA." }]} />,
  "logo-cloud": () => <LogoCloud className="w-full" label="Trusted by teams at" logos={[{ name: "Acme" }, { name: "Globex" }, { name: "Initech" }, { name: "Umbrella" }]} />,
  "point-sphere": () => <PointSphere className="w-56" label="Rotating sphere of points" />,
  "field-dots": () => <FieldDots className={box}>Move the pointer</FieldDots>,
  "particles-background": () => <ParticlesBackground className={box}>Particles</ParticlesBackground>,
  "particles-hero": () => <ParticlesHero className={heroCls} title="Particles" headingLevel={2} />,
  "scroll-velocity-skew": () => <ScrollVelocitySkew className="rounded-lg border border-border bg-card p-6 text-sm">Scroll the page fast to see this lean</ScrollVelocitySkew>,
  "swipe-actions-row": () => <SwipeActionsRow className="w-full max-w-sm" actions={[{ id: "a", label: "Archive", onSelect: () => undefined }, { id: "d", label: "Delete", tone: "destructive", onSelect: () => undefined }]}>Weekly review notes</SwipeActionsRow>,
  "command-palette-hero": () => <CommandPaletteHero className={heroCls} title="Find anything" headingLevel={2} commands={[{ id: "n", label: "New project", hint: "N" }, { id: "t", label: "Change theme", hint: "T" }, { id: "d", label: "Open docs", hint: "D" }]} />,
  "chip-marquee-hero": () => <ChipMarqueeHero className={heroCls} title="Everything you need" headingLevel={2} chips={["Buttons", "Inputs", "Cards", "Tables", "Heroes", "Footers", "Pricing"]} />,
  "magnetic-hero": () => <MagneticHero className={heroCls} words={["Interfaces", "that", "lean", "toward", "you"]} headingLevel={2} />,
  "orbit-hero": () => <OrbitHero className={heroCls} title="Everything in orbit" headingLevel={2} radius={80} items={[{ id: "a", label: "Buttons" }, { id: "b", label: "Inputs" }, { id: "c", label: "Cards" }, { id: "d", label: "Tables" }]} />,
  "swap-hero": () => <SwapHero className={heroCls} lead="Design faster" phrases={["with tokens", "with themes", "with copy and paste"]} headingLevel={2} />,
  "tilt-hero": () => <TiltHero className={heroCls} title="Product" headingLevel={2} media={<div className="grid h-32 place-items-center text-sm text-muted-foreground">screenshot</div>} />,
  "sticker-hero": () => <StickerHero className="rounded-lg border border-border py-24" title="Make it yours" headingLevel={2} stickers={[{ id: "a", label: "Ship it", x: 4, y: 8, rotate: -6 }, { id: "b", label: "Dark mode", x: 62, y: 8, rotate: 5 }, { id: "c", label: "Tokens", x: 6, y: 84, rotate: 4 }]} />,
  "curtain-hero": () => <CurtainHero className={heroCls} title="Before and after" headingLevel={2} before={<div className="flex h-full items-center justify-start bg-secondary px-6 text-sm">Before</div>} after={<div className="flex h-full items-center justify-end bg-accent px-6 text-sm">After</div>} />,
  "odometer": () => <Odometer value={12840} className="text-5xl font-extrabold text-foreground" />,
  "odometer-hero": () => <OdometerHero className={heroCls} title="Shipped" headingLevel={2} value={12840} valueLabel="components copied" />,
  "ripple-hero": () => <RippleHero className={heroCls} title="Click anywhere" headingLevel={2} />,
  "seat-pricing": () => <SeatPricing bands={[{ from: 1, to: 10, rate: 12 }, { from: 11, to: 50, rate: 9 }, { from: 51, to: 100, rate: 7 }]} defaultSeats={24} />,
  "expand-pricing": () => <ExpandPricing plans={[{ id: "free", name: "Free", monthly: 0, features: ["1 project", "Community support"] }, { id: "pro", name: "Pro", monthly: 19, yearly: 15, description: "For shipping teams.", features: ["Unlimited projects", "Priority support"] }, { id: "team", name: "Team", monthly: 49, yearly: 39, features: ["SSO", "Audit log"] }]} defaultValue="pro" />,
  "deck-pricing": () => <DeckPricing plans={[{ id: "free", name: "Free", monthly: 0, features: ["1 project", "Community support"] }, { id: "pro", name: "Pro", monthly: 19, yearly: 15, description: "For shipping teams.", features: ["Unlimited projects", "Priority support"] }, { id: "team", name: "Team", monthly: 49, yearly: 39, features: ["SSO", "Audit log"] }]} defaultValue="pro" />,
  "usage-pricing": () => <UsagePricing base={9} meters={[{ id: "req", label: "API requests", unit: "M", max: 50, included: 5, rate: 2, defaultValue: 12 }, { id: "gb", label: "Storage", unit: "GB", max: 500, step: 10, included: 50, rate: 0.1, defaultValue: 120 }]} />,
  "lit-pricing": () => <LitPricing name="Pro" price="$19" period="/ month" featured features={["Unlimited projects", "Priority support"]} />,
  "morph-pricing": () => <MorphPricing plans={[{ id: "free", name: "Free", monthly: 0, features: ["1 project", "Community support"] }, { id: "pro", name: "Pro", monthly: 19, yearly: 15, description: "For shipping teams.", features: ["Unlimited projects", "Priority support"] }, { id: "team", name: "Team", monthly: 49, yearly: 39, features: ["SSO", "Audit log"] }]} defaultValue="pro" />,
  "flip-pricing": () => <FlipPricing plans={[{ id: "free", name: "Free", monthly: 0, features: ["1 project", "Community support"] }, { id: "pro", name: "Pro", monthly: 19, yearly: 15, description: "For shipping teams.", features: ["Unlimited projects", "Priority support"] }, { id: "team", name: "Team", monthly: 49, yearly: 39, features: ["SSO", "Audit log"] }]} />,
  "receipt-pricing": () => <ReceiptPricing planName="Pro plan" planPrice={19} defaultSelected={["support"]} addons={[{ id: "seats", label: "Extra seats (5)", price: 15 }, { id: "support", label: "Priority support", price: 9 }, { id: "domain", label: "Custom domain", price: 5 }]} />,
  "compare-table": () => <CompareTable columns={[{ id: "free", name: "Free", price: "$0" }, { id: "pro", name: "Pro", price: "$19" }, { id: "team", name: "Team", price: "$49" }]} defaultValue="pro" rows={[{ feature: "Projects", values: ["3", "Unlimited", "Unlimited"] }, { feature: "Custom domains", values: [false, true, true] }, { feature: "SSO", values: [false, false, true] }, { feature: "Uptime SLA", values: [false, false, "99.9%"] }]} />,
  "wordmark-footer": () => <WordmarkFooter wordmark="GOAT UI" columns={[{ title: "Product", links: [{ label: "Components", href: "#" }, { label: "Docs", href: "#" }] }, { title: "Company", links: [{ label: "About", href: "#" }, { label: "Contact", href: "#" }] }]} />,
  "disclosure-footer": () => <DisclosureFooter columns={[{ title: "Product", links: [{ label: "Components", href: "#" }, { label: "Docs", href: "#" }] }, { title: "Company", links: [{ label: "About", href: "#" }, { label: "Contact", href: "#" }] }]} defaultOpen="Product" legal="© 2026 GOAT UI" />,
  "launch-footer": () => <LaunchFooter columns={[{ title: "Product", links: [{ label: "Components", href: "#" }, { label: "Docs", href: "#" }] }, { title: "Company", links: [{ label: "About", href: "#" }, { label: "Contact", href: "#" }] }]} onLaunch={() => {}} />,
  "ribbon-footer": () => <RibbonFooter heading="Take what you need" links={[{ label: "Components", href: "#" }, { label: "Docs", href: "#" }, { label: "Changelog", href: "#" }, { label: "Community", href: "#" }]} legal="© 2026 GOAT UI" />,
  "prefs-footer": () => <PrefsFooter columns={[{ title: "Product", links: [{ label: "Components", href: "#" }, { label: "Docs", href: "#" }] }, { title: "Company", links: [{ label: "About", href: "#" }, { label: "Contact", href: "#" }] }]} languages={[{ value: "en", label: "English" }, { value: "hi", label: "Hindi" }, { value: "fr", label: "French" }]} />,
  "focus-footer": () => <FocusFooter heading="Let's build something good." links={[{ label: "Components", href: "#" }, { label: "Docs", href: "#" }, { label: "Changelog", href: "#" }, { label: "Community", href: "#" }]} />,
  "clock-footer": () => <ClockFooter heading="Support follows the sun." zones={[{ city: "San Francisco", timeZone: "America/Los_Angeles" }, { city: "London", timeZone: "Europe/London" }, { city: "Hyderabad", timeZone: "Asia/Kolkata" }]} />,
  "slide-footer": () => <SlideFooter heading="Join 18,000 builders" columns={[{ title: "Product", links: [{ label: "Components", href: "#" }, { label: "Docs", href: "#" }] }, { title: "Company", links: [{ label: "About", href: "#" }, { label: "Contact", href: "#" }] }]} />,
  "status-footer": () => <StatusFooter columns={[{ title: "Product", links: [{ label: "Components", href: "#" }, { label: "Docs", href: "#" }] }, { title: "Company", links: [{ label: "About", href: "#" }, { label: "Contact", href: "#" }] }]} days={Array.from({ length: 30 }, (_, i) => ({ label: `Day ${i + 1}`, uptime: i === 12 ? 97.4 : i === 20 ? 99.2 : 99.95 }))} />,
};

function ReorderDemo() {
  const [items, setItems] = React.useState<{ id: string; label: React.ReactNode }[]>([
    { id: "a", label: "Design tokens" },
    { id: "b", label: "Components" },
    { id: "c", label: "Docs" },
  ]);
  return <ReorderList className="w-full" items={items} onItemsChange={setItems} />;
}
