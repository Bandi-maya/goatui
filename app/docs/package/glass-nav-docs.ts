import type { ComponentDoc } from "./components-data";

/** Docs entries for the glass nav family, spread at the end of COMPONENT_DOCS. */
export const GLASS_NAV_DOCS: ComponentDoc[] = [
  {
    "slug": "glass-nav-bar",
    "name": "GlassNavBar",
    "description": "Floating glass navigation bar with a sliding selection lens and a small-screen menu.",
    "usage": "import { LiquidGlassProvider, GlassNavBar } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassNavBar items={items} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassNavBar",
    "props": [
      {
        "name": "items",
        "type": "readonly GlassNavItem[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "value",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onValueChange",
        "type": "(id: string) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "brand",
        "type": "React.ReactNode",
        "default": "undefined",
        "description": "Brand shown at the left."
      },
      {
        "name": "ctaLabel",
        "type": "string",
        "default": "undefined",
        "description": "Optional call to action at the right."
      },
      {
        "name": "onCtaClick",
        "type": "() => void",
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
    "slug": "glass-tabs",
    "name": "GlassTabs",
    "description": "Glass tab strip and panel with a sliding lens and arrow-key navigation.",
    "usage": "import { LiquidGlassProvider, GlassTabs } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassTabs tabs={tabs} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassTabs",
    "props": [
      {
        "name": "tabs",
        "type": "readonly GlassTabItem[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "value",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onValueChange",
        "type": "(id: string) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "height",
        "type": "number",
        "default": "undefined",
        "description": "Stage height in px. Default 190."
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
    "slug": "glass-modal",
    "name": "GlassModal",
    "description": "A focus-trapped modal dialog drawn as a liquid glass lens.",
    "usage": "import { LiquidGlassProvider, GlassModal } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassModal title={title} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassModal",
    "props": [
      {
        "name": "children",
        "type": "React.ReactElement",
        "default": "undefined",
        "description": "Element that opens the modal, rendered via asChild."
      },
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "description",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "confirmLabel",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "cancelLabel",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onConfirm",
        "type": "() => void",
        "default": "undefined",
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
  }
];
