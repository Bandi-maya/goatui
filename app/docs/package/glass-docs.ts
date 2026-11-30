import type { ComponentDoc } from "./components-data";

/** Docs entries for the liquid glass components, spread at the end of COMPONENT_DOCS. */
export const GLASS_DOCS: ComponentDoc[] = [
  {
    "slug": "glass-checklist",
    "name": "GlassChecklist",
    "description": "Onboarding checklist on a liquid glass lens with a live progress bar.",
    "usage": "import { LiquidGlassProvider, GlassChecklist } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassChecklist items={items} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassChecklist",
    "props": [
      {
        "name": "items",
        "type": "readonly GlassChecklistItem[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "title",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onItemToggle",
        "type": "(id: string, done: boolean) => void",
        "default": "undefined",
        "description": "Called with the item id and its new state after a press."
      },
      {
        "name": "height",
        "type": "number",
        "default": "varies",
        "description": "Stage height in px (from GlassPanel)."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "glass-auth-card",
    "name": "GlassAuthCard",
    "description": "Magic link sign-in card on a liquid glass lens; Send enables for a valid email.",
    "usage": "import { LiquidGlassProvider, GlassAuthCard } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassAuthCard />\n</LiquidGlassProvider>",
    "propsTitle": "GlassAuthCard",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "description",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onSubmit",
        "type": "(email: string) => void",
        "default": "undefined",
        "description": "Called with the email when a valid address is submitted."
      },
      {
        "name": "submitLabel",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "height",
        "type": "number",
        "default": "varies",
        "description": "Stage height in px (from GlassPanel)."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "glass-stats-row",
    "name": "GlassStatsRow",
    "description": "A row of headline numbers on a liquid glass lens.",
    "usage": "import { LiquidGlassProvider, GlassStatsRow } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassStatsRow stats={stats} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassStatsRow",
    "props": [
      {
        "name": "stats",
        "type": "readonly GlassStat[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "height",
        "type": "number",
        "default": "varies",
        "description": "Stage height in px (from GlassPanel)."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "glass-pricing-card",
    "name": "GlassPricingCard",
    "description": "Pricing card on a liquid glass lens with a working billing switch.",
    "usage": "import { LiquidGlassProvider, GlassPricingCard } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassPricingCard plan={plan} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassPricingCard",
    "props": [
      {
        "name": "plan",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "badge",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "monthly",
        "type": "number",
        "default": "required",
        "description": "Price per seat per month when billed monthly."
      },
      {
        "name": "yearly",
        "type": "number",
        "default": "required",
        "description": "Price per seat per month when billed yearly."
      },
      {
        "name": "currency",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "features",
        "type": "readonly string[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "ctaLabel",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onSelect",
        "type": "(billing: \"monthly\" | \"yearly\") => void",
        "default": "undefined",
        "description": "Called with the chosen billing period when the call to action is pressed."
      },
      {
        "name": "defaultYearly",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "height",
        "type": "number",
        "default": "varies",
        "description": "Stage height in px (from GlassPanel)."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "glass-testimonial-card",
    "name": "GlassTestimonialCard",
    "description": "Customer quote on a liquid glass lens with an accessible star rating.",
    "usage": "import { LiquidGlassProvider, GlassTestimonialCard } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassTestimonialCard quote={quote} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassTestimonialCard",
    "props": [
      {
        "name": "quote",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "role",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "rating",
        "type": "number",
        "default": "undefined",
        "description": "Star rating from 0 to 5."
      },
      {
        "name": "height",
        "type": "number",
        "default": "varies",
        "description": "Stage height in px (from GlassPanel)."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  }
];
