# @goatui/react

Prop-driven, themeable React component library for GoatUI. Pre-release: not yet published to npm.

## Install

```bash
npm install @goatui/react
```

## Setup

Import the compiled stylesheet once at the root of the app, then wrap the tree in `GoatProvider`:

```tsx
import "@goatui/react/styles.css";
import { GoatProvider } from "@goatui/react";

export default function App({ children }: { children: React.ReactNode }) {
  return <GoatProvider defaultTheme="goat-light">{children}</GoatProvider>;
}
```

The stylesheet ships design tokens (`--goat-*`) and the compiled utilities the components use. It contains no preflight, so it never resets a consumer app's global styles.

## Components

89 documented components, grouped as in the docs sidebar. Every component has a live example and props table at `/docs/package/components`. Composed families also export their parts (for example `CardHeader`, `DialogContent`, `SheetTitle`).

- **Buttons**: `Button`, `SlideToConfirm`, `SplitButton`
- **Form controls**: `ChipInput`, `Field`, `Input`, `Label`, `MentionTextarea`, `NewsletterForm`, `RadioGroup`, `SegmentedControl`, `Select`, `SmartDateInput`, `StopSlider`, `Textarea`
- **Checkboxes and switches**: `CheckList`, `Checkbox`, `CheckboxCard`, `CheckboxMatrix`, `CheckboxOptionGroup`, `CheckboxTree`, `ChipCheckGroup`, `DotMatrixCheckbox`, `DrawnCheckbox`, `ScrollToAgree`, `SpringSwitch`, `SwipeCheckRow`, `Switch`, `SwitchField`, `Toggle`, `ToggleGroup`
- **Selection and pickers**: `CardCarouselSelect`, `Combobox`, `FanSelect`, `MultiCombobox`, `SearchSelect`, `SeatGrid`, `StepperSelect`, `WheelSelect`
- **Overlays**: `CommandPalette`, `ConfirmDialog`, `Dialog`, `DropdownMenu`, `HoverCard`, `Popover`, `Sheet`, `Tooltip`
- **Navigation**: `Accordion`, `BillingToggle`, `FaqList`, `Tabs`
- **Data display**: `Avatar`, `AvatarGroup`, `Badge`, `Card`, `CountBadge`, `DescriptionList`, `EmptyState`, `Progress`, `ProgressRing`, `Separator`, `Skeleton`, `StatCard`, `StatusBadge`, `Table`, `UserAvatar`
- **Charts**: `BarChart`, `DonutChart`, `Gauge`, `Heatmap`, `LineChart`, `Sparkline`
- **Lists and timelines**: `ActivityFeed`, `List`, `ReorderList`, `Steps`, `Timeline`
- **Feedback**: `Alert`, `ErrorPage`, `ErrorState`, `Toast`
- **Marketing**: `AnnouncementBanner`, `CallToAction`, `FeatureGrid`, `LogoCloud`, `PricingCard`, `SiteFooter`, `StatsStrip`, `TestimonialCard`

Feedback also includes the imperative `toast()` API (`toast.success`, `toast.error`, `toast.loading`, `toast.promise`) with `Toaster`.
Forms: `Button`, `Input`, `Textarea`, `Label`, `Checkbox`, `Switch`, `RadioGroup`, `Select`, `Toggle`, `Field` (label + control + description/error helper). Overlays: `Dialog`, `Popover`, `Tooltip`, `DropdownMenu`. Navigation: `Tabs`, `Accordion`. Data display: `Card`, `Badge`, `Table`, `Progress`, `Separator`, `Skeleton`, `Avatar`. Feedback: `Toaster` + `toast()` imperative API with `toast.success`, `toast.error`, `toast.loading` and `toast.promise`.

```tsx
import { Button, Input, Badge, Card, CardHeader, CardTitle, CardContent, Checkbox, Label, Textarea } from "@goatui/react";

<Button variant="default" size="lg">Save</Button>
<Button variant="outline" loading>Saving</Button>
<Input placeholder="Email" hasError={!!error} />
<Badge variant="secondary">Beta</Badge>
```

Every component is typed, forwards refs, spreads native HTML props onto the underlying element, and merges a consumer `className` last so call-site overrides win.

## Themes

Eight themes ship as token sets: `goat-light`, `goat-dark`, `leather-black`, `midnight-blue`, `cyber-neon`, `glass-frost`, `enterprise-gray`, `luxury-gold`.

```tsx
import { useGoatTheme } from "@goatui/react";

const { theme, mode, setTheme, toggleTheme, themes } = useGoatTheme();
```

`GoatProvider` applies a `theme-<name>` class plus `light`/`dark` to `<html>`, persists the choice to `localStorage` (key `goat-theme`), and syncs across tabs. Controlled usage (`theme` prop) and storage opt-out (`enableStorage={false}`) are supported.

## Design tokens

All colors are HSL triplets exposed as `--goat-*` custom properties (`--goat-background`, `--goat-primary`, `--goat-ring`, ...). Component utilities reference the tokens, so overriding a token re-themes every component:

```css
:root {
  --goat-primary: 217 91% 60%;
}
```

## Development

```bash
npm install
npm run typecheck   # strict tsc
npm test            # vitest + Testing Library
npm run build       # tsup (ESM + CJS + .d.ts) and compiled dist/styles.css
npm pack            # verify the publishable tarball
```
