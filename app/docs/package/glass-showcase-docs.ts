import type { ComponentDoc } from "./components-data";

/** Docs entries for the glass showcase family, spread at the end of COMPONENT_DOCS. */
export const GLASS_SHOWCASE_DOCS: ComponentDoc[] = [
  {
    "slug": "glass-meter-set",
    "name": "GlassMeterSet",
    "description": "Labelled role=meter bars on a glass lens.",
    "usage": "import { LiquidGlassProvider, GlassMeterSet } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassMeterSet meters={meters} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassMeterSet",
    "props": [
      {
        "name": "meters",
        "type": "readonly GlassMeter[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "max",
        "type": "number",
        "default": "undefined",
        "description": "Upper bound of every meter. Default 100."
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
    "slug": "glass-context-toolbar",
    "name": "GlassContextToolbar",
    "description": "Toggle tool row on glass with roving arrow key focus.",
    "usage": "import { LiquidGlassProvider, GlassContextToolbar } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassContextToolbar tools={tools} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassContextToolbar",
    "props": [
      {
        "name": "tools",
        "type": "readonly GlassToolbarTool[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "label",
        "type": "string",
        "default": "required",
        "description": "Accessible name for the toolbar."
      },
      {
        "name": "pressed",
        "type": "readonly string[]",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultPressed",
        "type": "readonly string[]",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onPressedChange",
        "type": "(ids: string[]) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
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
    "slug": "glass-video-card",
    "name": "GlassVideoCard",
    "description": "Video card with a glass play control driving a real video element.",
    "usage": "import { LiquidGlassProvider, GlassVideoCard } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassVideoCard title={title} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassVideoCard",
    "props": [
      {
        "name": "src",
        "type": "string",
        "default": "undefined",
        "description": "Video source. When set, a real video element plays under the lens."
      },
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "meta",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "duration",
        "type": "string",
        "default": "undefined",
        "description": "Duration label, for example \"2:41\"."
      },
      {
        "name": "onPlayingChange",
        "type": "(playing: boolean) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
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
    "slug": "glass-pricing-toggle",
    "name": "GlassPricingToggle",
    "description": "Billing cycle switch above a glass price card.",
    "usage": "import { LiquidGlassProvider, GlassPricingToggle } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassPricingToggle plan={plan} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassPricingToggle",
    "props": [
      {
        "name": "plan",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "cycles",
        "type": "readonly GlassPricingCycle[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "features",
        "type": "readonly string[]",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "cta",
        "type": "string",
        "default": "undefined",
        "description": "Action label. Default \"Choose plan\"."
      },
      {
        "name": "onChoose",
        "type": "(cycleId: string) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultCycle",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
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
    "slug": "glass-banner",
    "name": "GlassBanner",
    "description": "Dismissible announcement banner on glass.",
    "usage": "import { LiquidGlassProvider, GlassBanner } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassBanner title={title} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassBanner",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Bold lead-in."
      },
      {
        "name": "message",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "action",
        "type": "{ label: string; href: string }",
        "default": "undefined",
        "description": "Optional link."
      },
      {
        "name": "onDismiss",
        "type": "() => void",
        "default": "undefined",
        "description": "Called after the banner is dismissed."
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
    "slug": "glass-faq",
    "name": "GlassFaq",
    "description": "Single-open FAQ list of glass disclosure cards.",
    "usage": "import { LiquidGlassProvider, GlassFaq } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassFaq items={items} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassFaq",
    "props": [
      {
        "name": "items",
        "type": "readonly GlassFaqItem[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "defaultOpen",
        "type": "string | null",
        "default": "undefined",
        "description": "Id of the item open at first. Default is the first item."
      },
      {
        "name": "className",
        "type": "string",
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
    "slug": "glass-command-palette",
    "name": "GlassCommandPalette",
    "description": "Glass command palette with filter, arrows, Enter and Ctrl K.",
    "usage": "import { LiquidGlassProvider, GlassCommandPalette } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassCommandPalette commands={commands} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassCommandPalette",
    "props": [
      {
        "name": "commands",
        "type": "readonly GlassCommand[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "open",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onOpenChange",
        "type": "(open: boolean) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "shortcut",
        "type": "string",
        "default": "undefined",
        "description": "Opens on Ctrl or Cmd plus this key. Default \"k\". Pass \"\" to turn off."
      },
      {
        "name": "children",
        "type": "React.ReactElement",
        "default": "undefined",
        "description": "Optional trigger element rendered via asChild."
      },
      {
        "name": "placeholder",
        "type": "string",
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
  }
];
