import type { ComponentDoc } from "./components-data";

/** Gallery migration docs: Footers, Pricing, Testimonials, Stats, Features, Logos, Banners. */
export const GALLERY_DOCS_C: ComponentDoc[] = [
  {
    slug: "site-footer",
    name: "SiteFooter",
    description: "Multi-column footer with a brand block and a bottom line.",
    usage: "import { SiteFooter } from \"@goatui/react\";\n\n<SiteFooter brand=\"GoatUI\" legal=\"\u00a9 2026 GoatUI\" columns={[{ title: \"Product\", links: [{ label: \"Docs\", href: \"/docs\" }] }]} />",
    propsTitle: "SiteFooter",
    props: [
      {"name": "columns", "type": "{ title: string; links: { label; href }[] }[]", "default": "-", "description": "Each column renders as a labelled nav."},
      {"name": "brand", "type": "ReactNode", "default": "-", "description": "Left block."},
      {"name": "legal", "type": "ReactNode", "default": "-", "description": "Bottom-left line."},
      {"name": "bottomEnd", "type": "ReactNode", "default": "-", "description": "Bottom-right slot, e.g. social links."},
    ],
  },
  {
    slug: "pricing-card",
    name: "PricingCard",
    description: "One pricing plan with a feature list and an action slot.",
    usage: "import { PricingCard, Button } from \"@goatui/react\";\n\n<PricingCard featured name=\"Pro\" price=\"$12\" period=\"/ month\" features={[\"Unlimited seats\"]} action={<Button className=\"w-full\">Choose Pro</Button>} />",
    propsTitle: "PricingCard",
    props: [
      {"name": "name / price / period", "type": "string", "default": "-", "description": "Plan name, formatted price, text after the price."},
      {"name": "features", "type": "string[]", "default": "-", "description": "Checklist."},
      {"name": "featured", "type": "boolean", "default": "false", "description": "Primary border and badge."},
      {"name": "featuredLabel", "type": "string", "default": "\"Most popular\"", "description": "Badge text."},
      {"name": "description / action", "type": "ReactNode", "default": "-", "description": "Optional slots."},
    ],
  },
  {
    slug: "billing-toggle",
    name: "BillingToggle",
    description: "Monthly or yearly switch with radio semantics and arrow keys.",
    usage: "import { BillingToggle } from \"@goatui/react\";\n\n<BillingToggle savingsLabel=\"Save 20%\" onValueChange={(v) => setPeriod(v)} />",
    propsTitle: "BillingToggle",
    props: [
      {"name": "value / defaultValue", "type": "\"monthly\" | \"yearly\"", "default": "\"monthly\"", "description": "Controlled or initial value."},
      {"name": "onValueChange", "type": "(value) => void", "default": "-", "description": "Called on change."},
      {"name": "savingsLabel", "type": "string", "default": "-", "description": "Shown beside Yearly."},
    ],
  },
  {
    slug: "testimonial-card",
    name: "TestimonialCard",
    description: "Customer quote with author, role and optional star rating.",
    usage: "import { TestimonialCard } from \"@goatui/react\";\n\n<TestimonialCard quote=\"Cut our build time in half.\" author=\"Asha Rao\" role=\"CTO, Acme\" rating={5} />",
    propsTitle: "TestimonialCard",
    props: [
      {"name": "quote", "type": "ReactNode", "default": "-", "description": "The quote."},
      {"name": "author / role", "type": "string", "default": "-", "description": "Caption."},
      {"name": "avatarSrc", "type": "string", "default": "-", "description": "Author image."},
      {"name": "rating", "type": "number", "default": "-", "description": "1 to 5. Clamped. Omit to hide stars."},
    ],
  },
  {
    slug: "stats-strip",
    name: "StatsStrip",
    description: "Row of big numbers as a semantic description list.",
    usage: "import { StatsStrip } from \"@goatui/react\";\n\n<StatsStrip items={[{ label: \"Users\", value: \"12k\" }, { label: \"Uptime\", value: \"99.9%\" }]} />",
    propsTitle: "StatsStrip",
    props: [
      {"name": "items", "type": "{ label; value; hint? }[]", "default": "-", "description": "Stats."},
      {"name": "columns", "type": "2 | 3 | 4", "default": "4", "description": "Columns on wide screens."},
    ],
  },
  {
    slug: "feature-grid",
    name: "FeatureGrid",
    description: "Grid of feature blurbs with optional icons.",
    usage: "import { FeatureGrid } from \"@goatui/react\";\n\n<FeatureGrid features={[{ title: \"Fast\", description: \"Ships no runtime you do not use.\" }]} />",
    propsTitle: "FeatureGrid",
    props: [
      {"name": "features", "type": "{ title; description; icon? }[]", "default": "-", "description": "Items."},
      {"name": "columns", "type": "1 | 2 | 3", "default": "3", "description": "Columns on wide screens."},
      {"name": "variant", "type": "\"cards\" | \"plain\"", "default": "\"cards\"", "description": "Boxed or plain."},
    ],
  },
  {
    slug: "logo-cloud",
    name: "LogoCloud",
    description: "Trusted-by row of logos, with a text fallback.",
    usage: "import { LogoCloud } from \"@goatui/react\";\n\n<LogoCloud title=\"Trusted by\" logos={[{ name: \"Acme\" }, { name: \"Globex\" }]} />",
    propsTitle: "LogoCloud",
    props: [
      {"name": "logos", "type": "{ name; src?; href? }[]", "default": "-", "description": "Logos. Without src the name is shown as text."},
      {"name": "title", "type": "string", "default": "-", "description": "Small heading."},
      {"name": "muted", "type": "boolean", "default": "true", "description": "Dim until hovered."},
    ],
  },
  {
    slug: "announcement-banner",
    name: "AnnouncementBanner",
    description: "Full-width site banner with an action and optional dismiss.",
    usage: "import { AnnouncementBanner } from \"@goatui/react\";\n\n<AnnouncementBanner dismissible action={<a href=\"/changelog\">Read more</a>}>GoatUI 0.2 is out</AnnouncementBanner>",
    propsTitle: "AnnouncementBanner",
    props: [
      {"name": "children", "type": "ReactNode", "default": "-", "description": "Message."},
      {"name": "action", "type": "ReactNode", "default": "-", "description": "Link or button after the message."},
      {"name": "tone", "type": "\"primary\" | \"muted\"", "default": "\"primary\"", "description": "Background."},
      {"name": "dismissible / onDismiss", "type": "boolean / fn", "default": "false", "description": "Close button."},
    ],
  },
];
