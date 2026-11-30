import type { ComponentDoc } from "./components-data";

/** Docs entries for the glass over family, spread at the end of COMPONENT_DOCS. */
export const GLASS_OVER_DOCS: ComponentDoc[] = [
  {
    "slug": "glass-popover-menu",
    "name": "GlassPopoverMenu",
    "description": "Button that opens a glass lens menu with arrow key navigation and typeahead.",
    "usage": "import { LiquidGlassProvider, GlassPopoverMenu } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassPopoverMenu label={label} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassPopoverMenu",
    "props": [
      {
        "name": "label",
        "type": "string",
        "default": "required",
        "description": "Button label."
      },
      {
        "name": "items",
        "type": "readonly GlassMenuItem[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "align",
        "type": "\"start\" | \"center\" | \"end\"",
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
    "slug": "glass-context-menu",
    "name": "GlassContextMenu",
    "description": "Right click, long press or Shift+F10 opens a glass context menu at the pointer.",
    "usage": "import { LiquidGlassProvider, GlassContextMenu } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassContextMenu items={items} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassContextMenu",
    "props": [
      {
        "name": "items",
        "type": "readonly GlassMenuItem[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "default": "required",
        "description": "Content that opens the menu on right click, long press or the context menu key."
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
    "slug": "glass-drawer",
    "name": "GlassDrawer",
    "description": "Side drawer on a tall glass lens with focus trap and Escape to close.",
    "usage": "import { LiquidGlassProvider, GlassDrawer } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassDrawer title={title} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassDrawer",
    "props": [
      {
        "name": "children",
        "type": "React.ReactElement",
        "default": "undefined",
        "description": "Element that opens the drawer, rendered via asChild."
      },
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "links",
        "type": "readonly GlassDrawerLink[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "side",
        "type": "\"left\" | \"right\"",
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
  },
  {
    "slug": "glass-skeleton",
    "name": "GlassSkeleton",
    "description": "Pulsing loading placeholder on a glass lens, reduced-motion safe.",
    "usage": "import { LiquidGlassProvider, GlassSkeleton } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassSkeleton />\n</LiquidGlassProvider>",
    "propsTitle": "GlassSkeleton",
    "props": [
      {
        "name": "lines",
        "type": "number",
        "default": "undefined",
        "description": "Number of text lines under the header row. Default 2."
      },
      {
        "name": "avatar",
        "type": "boolean",
        "default": "undefined",
        "description": "Shows a round avatar placeholder in the header row. Default true."
      },
      {
        "name": "label",
        "type": "string",
        "default": "undefined",
        "description": "Accessible name for the loading region."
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
    "slug": "glass-notification-center",
    "name": "GlassNotificationCenter",
    "description": "Notification list on glass with per-item dismiss and Clear all.",
    "usage": "import { LiquidGlassProvider, GlassNotificationCenter } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassNotificationCenter items={items} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassNotificationCenter",
    "props": [
      {
        "name": "items",
        "type": "readonly GlassNotification[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "onDismiss",
        "type": "(id: string) => void",
        "default": "undefined",
        "description": "Called after an item is dismissed."
      },
      {
        "name": "onClearAll",
        "type": "(ids: string[]) => void",
        "default": "undefined",
        "description": "Called after Clear all, with every id that was shown."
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
