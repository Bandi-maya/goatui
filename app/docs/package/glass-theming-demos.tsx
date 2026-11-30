"use client";

import { type ReactNode } from "react";
import { ThemeModeSwitch, DensityToggle, RadiusPicker, AccentPicker, ContrastChip, TokenTable, ColorPalettePreview, SpacingScale, FontPairingCard, TypeScale } from "../../../packages/react/src";

/** Controls that change the page theme act on the whole docs page, the same as in an app. */
const box = (node: ReactNode) => <div className="mx-auto w-full max-w-lg">{node}</div>;

/** Live examples for the theming and design token docs pages. */
export const THEMING_DEMOS: Record<string, () => ReactNode> = {
  "theme-mode-switch": () => box(<ThemeModeSwitch defaultValue="system" />),
  "density-toggle": () => box(<DensityToggle />),
  "radius-picker": () => box(<RadiusPicker />),
  "accent-picker": () => box(<AccentPicker />),
  "contrast-chip": () => box(<div className="flex flex-wrap gap-2"><ContrastChip foreground="#111111" background="#ffffff" /><ContrastChip foreground="#777777" background="#ffffff" /><ContrastChip foreground="#3b82f6" background="#ffffff" large /></div>),
  "token-table": () => box(<TokenTable tokens={[{ name: "--goat-primary", value: "217 91% 60%", description: "Brand" }, { name: "--goat-background", value: "42 45% 94%" }, { name: "--goat-border", value: "35 20% 82%" }, { name: "--goat-radius", value: "1rem" }]} />),
  "color-palette-preview": () => box(<ColorPalettePreview swatches={[{ token: "--goat-background", label: "Background" }, { token: "--goat-primary", label: "Primary" }, { token: "--goat-muted", label: "Muted" }, { token: "--goat-border", label: "Border" }]} />),
  "spacing-scale": () => box(<SpacingScale />),
  "font-pairing-card": () => box(<FontPairingCard />),
  "type-scale": () => box(<TypeScale />),
};
