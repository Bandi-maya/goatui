# Settings and preferences extras: wiring notes

New files only. `src/prefs.ts` is a local barrel for tests; per the parent, append exports at the END of `src/index.ts` instead. Noindex: no gallery index entry is added here beyond the docs pages below.

**Order dependency:** `pref-theme-picker.tsx` imports `useRovingKeys` from `components/creative-utils.ts` (Creative patch). Nothing else outside this patch.

## 1. src/index.ts (append at END)
```ts
export * from "./prefs";
```
Names: PrefThemePicker, PrefLocaleRow, PrefShortcutRow, PrefQuietHours, PrefDataExportCard, PrefConnectedAppRow, PrefSessionRow, PrefTwoFactorSteps, PrefPhotoCard, PrefDeleteAccountCard, PrefA11yOptions, PrefStorageRow, prefFormatBytes, prefIsQuietNow, prefQuietLabel, prefKeyCombo, prefIsValidOtp, plus types (PrefThemeOption, PrefChoice, PrefQuietHoursValue, PrefExportStatus, PrefPhotoAdjust, PrefA11yOption, PrefStorageSegment).
Everything has a Pref prefix to stay clear of Settings extras, Notifications, Account billing, Admin, Developer platform and Overlays. Collision check was against my own tree only. Likeliest clash: type `PrefChoice`. Rename with `as` at export if needed.

## 2. app/docs/package/components-data.ts
`import { GALLERY_DOCS_L } from "./gallery-docs-l";` and before the marker `  ...GALLERY_DOCS_L,`

## 3. app/docs/package/component-demo.tsx
`import { GALLERY_DEMOS_L } from "./gallery-demos-l";` and `  ...GALLERY_DEMOS_L,`

## 4. app/docs/package/component-families.ts
Reuse the Settings family name if one exists, otherwise add `"Preferences",` to FAMILY_ORDER (before "Other"). SLUG_FAMILY rows:
```ts
  // Preferences
  "pref-theme-picker": "Preferences", "pref-locale-row": "Preferences", "pref-shortcut-row": "Preferences", "pref-quiet-hours": "Preferences", "pref-data-export-card": "Preferences", "pref-connected-app-row": "Preferences",
  "pref-session-row": "Preferences", "pref-two-factor-steps": "Preferences", "pref-photo-card": "Preferences", "pref-delete-account-card": "Preferences", "pref-a11y-options": "Preferences", "pref-storage-row": "Preferences",
```

## 5. README.md
Add the line (and bump the count by 12):
`- **Preferences**: PrefA11yOptions, PrefConnectedAppRow, PrefDataExportCard, PrefDeleteAccountCard, PrefLocaleRow, PrefPhotoCard, PrefQuietHours, PrefSessionRow, PrefShortcutRow, PrefStorageRow, PrefThemePicker, PrefTwoFactorSteps`

## 6. Notes
- UI only. Nothing stores settings, talks to an auth server, checks codes, crops pixels, revokes tokens or deletes accounts. The host owns all of that.
- PrefTwoFactorSteps never sees a secret beyond what you pass. The host verifies the code and sets `verified`.
- PrefPhotoCard saves `{ zoom, x, y }`. The host crops the real image from those values.
- PrefDeleteAccountCard only gates the button. Re-check the person's identity on the server.
- Switches are native checkboxes with role switch. They look like checkboxes until the host adds switch styling.
- Theme swatches are data colours. Dark previews in the demos use neutral near-black, no blue tint.
- Pre-existing, not changed here: `index.css` declares `@theme` without `inline`, so `--color-*` resolve at `:root`. A `.dark` class on a subtree does not re-theme it. Put `dark` on `html`.
