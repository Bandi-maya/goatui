import type { ComponentDoc } from "./components-data";

/** Docs entries for the glass nav2 family, spread at the end of COMPONENT_DOCS. */
export const GLASS_NAV2_DOCS: ComponentDoc[] = [
  {
    "slug": "glass-sidebar-nav",
    "name": "GlassSidebarNav",
    "description": "Vertical glass navigation with a sliding selection lens.",
    "usage": "import { LiquidGlassProvider, GlassSidebarNav } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassSidebarNav items={items} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassSidebarNav",
    "props": [
      {
        "name": "items",
        "type": "readonly GlassSidebarItem[]",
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
        "name": "title",
        "type": "React.ReactNode",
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
    "slug": "glass-stepper",
    "name": "GlassStepper",
    "description": "Progress stepper on a glass lens with working Back and Next.",
    "usage": "import { LiquidGlassProvider, GlassStepper } from \"@goatui/react\";\n\n<LiquidGlassProvider>\n  <GlassStepper steps={steps} />\n</LiquidGlassProvider>",
    "propsTitle": "GlassStepper",
    "props": [
      {
        "name": "steps",
        "type": "readonly string[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "step",
        "type": "number",
        "default": "undefined",
        "description": "Controlled current step index."
      },
      {
        "name": "defaultStep",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onStepChange",
        "type": "(step: number) => void",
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
