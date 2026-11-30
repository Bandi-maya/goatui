# Integration notes: Charts, Data display, Overlays (worker C)

All component code is in new files. Shared-file edits are listed here exactly. The index edit (one appended block per group) is already applied at the END of `packages/react/src/index.ts` in this patch; the two docs hooks below

## 1. `packages/react/src/index.ts` (applied, appended at end)

The block that starts with `// Gallery migration: Charts, Data display, Overlays` (17 export lines, `BarChart` through `CommandPalette`, plus `export type { ChartTone }`). Nothing existing was changed.

## 2. Docs wiring (applied)

- `app/docs/package/components-data.ts`: two imports at the top (`GALLERY_DOCS_A`, `GALLERY_DOCS_B`) and `...GALLERY_DOCS_A, ...GALLERY_DOCS_B,` as the last entries of `COMPONENT_DOCS`. Add one spread and one import per later group file.
- `app/docs/package/component-demo.tsx`: two imports after the `@goatui/react` import and `...GALLERY_DEMOS_A, ...GALLERY_DEMOS_B,` at the top of `DEMOS`.
- New files own the content: `gallery-docs-a.ts`, `gallery-docs-b.ts`, `gallery-demos-a.tsx`, `gallery-demos-b.tsx`. `gallery-docs-*` import `ComponentDoc` as a type only, so there is no runtime cycle.
- Group A = Charts, Data display, Overlays. Group B = Alerts, Badges & Avatars, Calls to action, FAQs. Group D = Switches/Toggles/Checkboxes, Empty/Error, Timelines, Lists (`gallery-docs-d.ts`, `gallery-demos-d.tsx`, wired the same way). Group C = Footers, Pricing, Testimonials, Stats, Features, Logos, Banners (`gallery-docs-c.ts`, `gallery-demos-c.tsx`, wired the same way).

## Slugs added

bar-chart, line-chart, sparkline, donut-chart, gauge, heatmap, stat-card, timeline, description-list, empty-state, avatar-group, sheet, confirm-dialog, hover-card, command-palette. `chart-utils.ts` is an internal helper and is not exported.

## Dependencies

No new npm dependencies. Uses existing `@radix-ui/react-dialog`, `@radix-ui/react-popover`, `class-variance-authority`.

Group B slugs: alert, status-badge, count-badge, user-avatar, call-to-action, newsletter-form, faq-list.
Group C slugs: site-footer, pricing-card, billing-toggle, testimonial-card, stats-strip, feature-grid, logo-cloud, announcement-banner.
Group D slugs: switch-field, toggle-group, checkbox-tree, error-page, error-state, steps, activity-feed, list, reorder-list.

Group D overlap note: Switch, Toggle, Checkbox variants, SpringSwitch, EmptyState and Timeline already exist in the package, so group D adds only what they do not cover.

## Checkbox indeterminate, README, sidebar, exports test (worker C, final group)

- `src/components/checkbox.tsx` (shared file, additive): new `indeterminate` prop. It sets Radix `checked="indeterminate"` (aria-checked=mixed), shows a dash, and overrides `checked` only while true. Existing behaviour is unchanged. Docs row added to the `checkbox` entry in `components-data.ts`.
- Sidebar grouping and search: `app/docs/package/component-families.ts` (family order, `SLUG_FAMILY` slug to family table, `groupDocs`, `matchesQuery`), `components-nav.tsx` (`ComponentsIndex`, `ComponentsSidebar`). `components/page.tsx` now renders `ComponentsIndex`; `components/[slug]/page.tsx` shows `ComponentsSidebar` (sticky on lg, collapsible "Browse components" on small screens). Search matches name, slug words, description, family and prop names.
- Merge rule for other workers: when you add a docs entry, add its slug to `SLUG_FAMILY` and its name to the README Components list. `tests/docs-coverage.test.ts` fails if you do not.
- README: the Components section is now the grouped list (89 documented components at the time of this patch). The count line (`N documented components`) is checked by the test, so update it after merging.
- `tests/docs-coverage.test.ts` checks: every value export in `src/index.ts` exists at runtime and is covered by a docs entry (name, propsTitle or usage), non-component exports are on an explicit allowlist, every docs usage imports only real exports, slugs are unique kebab-case, every slug has a family and no family row is stale, README names every documented component, and the sidebar grouping and search logic.
- Docs added for previously undocumented parts (usage comments): DialogHeader/Footer/Close/Portal/Overlay, PopoverAnchor, DropdownMenuLabel/Separator/Group, SelectGroup/Label/Separator, TableFooter/Caption, SheetHeader/Footer/Close.
