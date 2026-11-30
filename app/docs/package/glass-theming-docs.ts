import type { ComponentDoc } from "./components-data";

/** Docs entries for the theming and design token family, spread at the end of COMPONENT_DOCS. */
export const THEMING_DOCS: ComponentDoc[] = [
  {
    "slug": "theme-mode-switch",
    "name": "ThemeModeSwitch",
    "description": "Light, Dark or System switch that toggles the dark class and follows the OS live.",
    "usage": "import { ThemeModeSwitch } from \"@goatui/react\";\n\n<ThemeModeSwitch />",
    "propsTitle": "ThemeModeSwitch",
    "props": [
      {
        "name": "value",
        "type": "ThemeMode",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "ThemeMode",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onValueChange",
        "type": "(mode: ThemeMode) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "target",
        "type": "ThemeTarget",
        "default": "undefined",
        "description": "Element that gets or loses the dark class. Defaults to the document root."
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
    "slug": "density-toggle",
    "name": "DensityToggle",
    "description": "Compact, comfortable or spacious setting written to data-density.",
    "usage": "import { DensityToggle } from \"@goatui/react\";\n\n<DensityToggle />",
    "propsTitle": "DensityToggle",
    "props": [
      {
        "name": "value",
        "type": "Density",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "Density",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onValueChange",
        "type": "(density: Density) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "target",
        "type": "ThemeTarget",
        "default": "undefined",
        "description": "Element that gets data-density. Defaults to the document root."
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
    "slug": "radius-picker",
    "name": "RadiusPicker",
    "description": "Corner radius picker that sets the --goat-radius token.",
    "usage": "import { RadiusPicker } from \"@goatui/react\";\n\n<RadiusPicker />",
    "propsTitle": "RadiusPicker",
    "props": [
      {
        "name": "options",
        "type": "readonly number[]",
        "default": "undefined",
        "description": "Radius choices in rem. Default 0, 0.5, 1, 1.5."
      },
      {
        "name": "value",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onValueChange",
        "type": "(rem: number) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "target",
        "type": "ThemeTarget",
        "default": "undefined",
        "description": "Element that gets --goat-radius. Defaults to the document root."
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
    "slug": "accent-picker",
    "name": "AccentPicker",
    "description": "Accent swatches that set the primary and ring tokens.",
    "usage": "import { AccentPicker } from \"@goatui/react\";\n\n<AccentPicker />",
    "propsTitle": "AccentPicker",
    "props": [
      {
        "name": "accents",
        "type": "readonly AccentOption[]",
        "default": "undefined",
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
        "name": "target",
        "type": "ThemeTarget",
        "default": "undefined",
        "description": "Element that gets --goat-primary and --goat-ring. Defaults to the document root."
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
    "slug": "contrast-chip",
    "name": "ContrastChip",
    "description": "WCAG contrast ratio chip with an AA or AAA result.",
    "usage": "import { ContrastChip } from \"@goatui/react\";\n\n<ContrastChip foreground={foreground} />",
    "propsTitle": "ContrastChip",
    "props": [
      {
        "name": "foreground",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "background",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "large",
        "type": "boolean",
        "default": "undefined",
        "description": "Text size context. Large text needs 3:1 for AA. Default false."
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
    "slug": "token-table",
    "name": "TokenTable",
    "description": "Searchable token table with swatches and copy buttons.",
    "usage": "import { TokenTable } from \"@goatui/react\";\n\n<TokenTable tokens={tokens} />",
    "propsTitle": "TokenTable",
    "props": [
      {
        "name": "tokens",
        "type": "readonly TokenRow[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "filterable",
        "type": "boolean",
        "default": "undefined",
        "description": "Shows a filter field. Default true."
      },
      {
        "name": "swatches",
        "type": "boolean",
        "default": "undefined",
        "description": "Draws a swatch for values that are HSL triplets or hex colors. Default true."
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
    "slug": "color-palette-preview",
    "name": "ColorPalettePreview",
    "description": "Live token swatch grid; click copies the variable.",
    "usage": "import { ColorPalettePreview } from \"@goatui/react\";\n\n<ColorPalettePreview swatches={swatches} />",
    "propsTitle": "ColorPalettePreview",
    "props": [
      {
        "name": "swatches",
        "type": "readonly PaletteSwatch[]",
        "default": "required",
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
    "slug": "spacing-scale",
    "name": "SpacingScale",
    "description": "Visual spacing scale with copyable values.",
    "usage": "import { SpacingScale } from \"@goatui/react\";\n\n<SpacingScale />",
    "propsTitle": "SpacingScale",
    "props": [
      {
        "name": "steps",
        "type": "readonly number[]",
        "default": "undefined",
        "description": "Steps in px. Default 4, 8, 12, 16, 24, 32, 48, 64."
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
    "slug": "font-pairing-card",
    "name": "FontPairingCard",
    "description": "Heading and body font pairing picker with a live sample.",
    "usage": "import { FontPairingCard } from \"@goatui/react\";\n\n<FontPairingCard />",
    "propsTitle": "FontPairingCard",
    "props": [
      {
        "name": "pairings",
        "type": "readonly FontPairing[]",
        "default": "undefined",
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
        "type": "(id: string, pairing: FontPairing) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "sampleHeading",
        "type": "string",
        "default": "undefined",
        "description": "Heading shown in the preview."
      },
      {
        "name": "sampleBody",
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
    "slug": "type-scale",
    "name": "TypeScale",
    "description": "Type scale preview with selectable ratio.",
    "usage": "import { TypeScale } from \"@goatui/react\";\n\n<TypeScale />",
    "propsTitle": "TypeScale",
    "props": [
      {
        "name": "base",
        "type": "number",
        "default": "undefined",
        "description": "Base size in px. Default 16."
      },
      {
        "name": "steps",
        "type": "number",
        "default": "undefined",
        "description": "Number of steps above the base. Default 4."
      },
      {
        "name": "defaultRatio",
        "type": "\"1.125\" | \"1.25\" | \"1.5\"",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onRatioChange",
        "type": "(ratio: number) => void",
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
