// Generated docs entries. Props tables mirror the component interfaces.
import type { ComponentDoc } from "./components-data";

export const GLASS_KIT_DOCS: ComponentDoc[] = [
  {
    slug: "glass-card",
    name: "GlassCard",
    description: "Content card on a glass lens with optional media, title, description and footer.",
    usage: "import { GlassCard } from \"@goatui/react\";\n\n<GlassCard title=\"Pro\" description=\"Everything in Free, plus more.\" footer={<button>Upgrade</button>} />",
    propsTitle: "GlassCard",
    props: [
      { name: "title", type: "ReactNode", default: "-", description: "Card heading." },
      { name: "description", type: "ReactNode", default: "-", description: "Supporting text." },
      { name: "media", type: "ReactNode", default: "-", description: "Icon or image above the title." },
      { name: "footer", type: "ReactNode", default: "-", description: "Buttons or links at the bottom." },
      { name: "headingLevel", type: "2 ", default: " 3 ", description: " 4" },
      { name: "children", type: "ReactNode", default: "-", description: "Extra content under the description." },
    ],
  },
  {
    slug: "glass-live-badge",
    name: "GlassLiveBadge",
    description: "Small status badge on a glass pill with a pulsing dot. The pulse stops for reduced motion.",
    usage: "import { GlassLiveBadge } from \"@goatui/react\";\n\n<GlassLiveBadge label=\"Live preview\" />",
    propsTitle: "GlassLiveBadge",
    props: [
      { name: "label", type: "string", default: "\"Live\"", description: "Badge text." },
      { name: "live", type: "boolean", default: "true", description: "Pulse the dot." },
    ],
  },
  {
    slug: "glass-progress",
    name: "GlassProgress",
    description: "Progress bar on a glass track. role=progressbar with value, min and max. Indeterminate when value is left out.",
    usage: "import { GlassProgress } from \"@goatui/react\";\n\n<GlassProgress label=\"Upload\" value={40} showValue />",
    propsTitle: "GlassProgress",
    props: [
      { name: "label", type: "string", default: "-", description: "Accessible name. Required." },
      { name: "value", type: "number", default: "-", description: "Current value. Leave out for indeterminate." },
      { name: "max", type: "number", default: "100", description: "Largest value." },
      { name: "showValue", type: "boolean", default: "false", description: "Show the percentage." },
    ],
  },
  {
    slug: "glass-theme-picker",
    name: "GlassThemePicker",
    description: "Theme and mode picker on a glass lens. Themes are native radios, mode is two toggle buttons.",
    usage: "import { GlassThemePicker } from \"@goatui/react\";\n\n<GlassThemePicker themes={[{ id: \"default\", label: \"Default\", color: \"#38bdf8\" }]} onModeChange={setMode} />",
    propsTitle: "GlassThemePicker",
    props: [
      { name: "themes", type: "GlassThemeOption[]", default: "-", description: "id, label, color (any CSS colour you supply)." },
      { name: "theme / defaultTheme", type: "string", default: "first theme", description: "Controlled or initial theme id." },
      { name: "onThemeChange", type: "(id: string) => void", default: "-", description: "Called on pick." },
      { name: "mode / defaultMode", type: "\"dark\" ", default: " \"light\"", description: "\"dark\"" },
      { name: "onModeChange", type: "(mode) => void", default: "-", description: "Shows the mode toggle when set." },
    ],
  },
  {
    slug: "glass-sparkline",
    name: "GlassSparkline",
    description: "Stat with a sparkline on a glass lens. The chart is decorative, and the whole card is one image with a text summary.",
    usage: "import { GlassSparkline } from \"@goatui/react\";\n\n<GlassSparkline label=\"Catalog views\" value=\"12,408\" delta=\"+18%\" points={[4, 6, 5, 8, 7, 10]} />",
    propsTitle: "GlassSparkline",
    props: [
      { name: "label", type: "string", default: "-", description: "Stat name." },
      { name: "value", type: "string", default: "-", description: "Main number." },
      { name: "delta", type: "string", default: "-", description: "Change text." },
      { name: "points", type: "number[]", default: "-", description: "Data, oldest first. Two or more draw a chart." },
    ],
  },
  {
    slug: "glass-carousel",
    name: "GlassCarousel",
    description: "Carousel on a glass frame. Previous and next buttons, dots and arrow keys. Only the current slide is exposed to assistive tech.",
    usage: "import { GlassCarousel } from \"@goatui/react\";\n\n<GlassCarousel label=\"Showcase\" slides={[{ id: \"a\", label: \"Intro\", content: <Slide /> }]} />",
    propsTitle: "GlassCarousel",
    props: [
      { name: "slides", type: "GlassCarouselSlide[]", default: "-", description: "id, label, content." },
      { name: "label", type: "string", default: "-", description: "Accessible name of the carousel." },
      { name: "index / defaultIndex", type: "number", default: "0", description: "Controlled or initial slide." },
      { name: "onIndexChange", type: "(index: number) => void", default: "-", description: "Called on change." },
      { name: "loop", type: "boolean", default: "true", description: "Wrap at the ends." },
      { name: "height", type: "number", default: "160", description: "Slide area height in px." },
    ],
  },
];
