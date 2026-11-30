import type { ComponentDoc } from "./components-data";

/** Docs entries for the glass layout family, spread at the end of COMPONENT_DOCS. */
export const GLASS_LAYOUT_DOCS: ComponentDoc[] = [
  {
    "slug": "glass-footer",
    "name": "GlassFooter",
    "description": "Site footer on a glass lens with brand, link columns and a legal line.",
    "usage": "import { LiquidGlassProvider, GlassFooter } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassFooter brand={brand} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassFooter",
    "props": [
      {
        "name": "brand",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "tagline",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "columns",
        "type": "readonly GlassFooterColumn[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "legal",
        "type": "string",
        "default": "undefined",
        "description": "Bottom line, for example a copyright."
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
    "slug": "glass-hero",
    "name": "GlassHero",
    "description": "Hero block on glass with headline, body and up to two real actions.",
    "usage": "import { LiquidGlassProvider, GlassHero } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassHero headline={headline} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassHero",
    "props": [
      {
        "name": "eyebrow",
        "type": "string",
        "default": "undefined",
        "description": "Small text above the headline."
      },
      {
        "name": "headline",
        "type": "string",
        "default": "required",
        "description": "Headline, rendered as h1."
      },
      {
        "name": "body",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "primary",
        "type": "GlassHeroAction",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "secondary",
        "type": "GlassHeroAction",
        "default": "undefined",
        "description": "Optional setting."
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
    "slug": "glass-newsletter-signup",
    "name": "GlassNewsletterSignup",
    "description": "Email signup on glass that validates the address and confirms on submit.",
    "usage": "import { LiquidGlassProvider, GlassNewsletterSignup } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassNewsletterSignup />\n</LiquidGlassProvider>",
    "propsTitle": "GlassNewsletterSignup",
    "props": [
      {
        "name": "heading",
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
        "description": "Called with a valid email on submit."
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
