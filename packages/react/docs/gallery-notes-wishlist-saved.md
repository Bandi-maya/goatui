# Gallery migration notes: Wishlist and saved items UI

Twelve wishlist/saved-items components for `@goatui/react`, all new designs
in the package's editorial card style. Four of the named items were already
claimed and were replaced: wishlist grid with price-drop badge (Commerce's
WishlistGrid - the price-drop idea survives as PriceDropAlertCard), recently
viewed strip (Commerce's RecentlyViewedRail), saved search row (the
Search/filter worker's SavedViewsBar) and bulk select toolbar (this
package's own BulkActionBar; MoveToCartBar is scoped to wishlist selection).

## Components
ShareListCard, MoveToCartBar, CompareTray, StockAlertToggle,
CollectionBoardTile, GiftRegistryProgress, BackInStockNotice,
SavedFitProfile, PriceDropAlertCard, PriceHistoryCard, BundleSaveCard,
RegistryThankYouTracker.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Wishlist and saved items UI`:

```ts
export { ShareListCard, type ShareListCardProps } from "./components/share-list-card";
export { MoveToCartBar, type MoveToCartBarProps } from "./components/move-to-cart-bar";
export { CompareTray, type CompareTrayProps, type CompareItem } from "./components/compare-tray";
export { StockAlertToggle, type StockAlertToggleProps, type StockAlertItem } from "./components/stock-alert-toggle";
export { CollectionBoardTile, type CollectionBoardTileProps, type CollectionBoard } from "./components/collection-board-tile";
export { GiftRegistryProgress, type GiftRegistryProgressProps, type RegistryMilestone } from "./components/gift-registry-progress";
export { BackInStockNotice, type BackInStockNoticeProps } from "./components/back-in-stock-notice";
export { SavedFitProfile, type SavedFitProfileProps, type FitEntry } from "./components/saved-fit-profile";
export { PriceDropAlertCard, type PriceDropAlertCardProps } from "./components/price-drop-alert-card";
export { PriceHistoryCard, type PriceHistoryCardProps } from "./components/price-history-card";
export { BundleSaveCard, type BundleSaveCardProps, type BundleItem } from "./components/bundle-save-card";
export { RegistryThankYouTracker, type RegistryThankYouTrackerProps, type ThankYouEntry } from "./components/registry-thank-you-tracker";
```

- Docs entries: `app/docs/package/gallery-docs-wishlist-saved.ts`
  (`GALLERY_DOCS_WISHLIST_SAVED`) - spread into the docs data like the other
  `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-wishlist-saved.tsx`
  (`GALLERY_DEMOS_WISHLIST_SAVED`) - keyed by slug, one per component.
- Tests: `packages/react/tests/wishlist-saved-ui.test.tsx` (13 tests).

## Design decisions vs nearest neighbors
- MoveToCartBar is wishlist-scoped (count + total + move), not
  BulkActionBar's admin actions.
- CompareTray is a pinned tray of products, not GlassCompareSlider (image
  compare).
- GiftRegistryProgress tracks gifts and contributors, not the single-goal
  SavingsGoalRing/GoalRingCard.
- StockAlertToggle is an interactive watch switch; StockBadge is static.
- PriceDropAlertCard is an alert with actions; PriceDisplay is a price.
- No new icons: reuses Check, X, Plus, ArrowRight, ArrowDown, Globe.

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
sample data as default props, tone tokens only, tabular-nums on amounts,
aria roles (region, radiogroup/radio, switch, status, progressbar, img on
the sparkline) on the interactive parts.
