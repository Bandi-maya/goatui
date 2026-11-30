# Gallery migration notes: Marketplace seller and listing UI

Twelve marketplace seller/listing components for `@goatui/react`, all new
designs in the package's editorial card style. Six of the named items were
already claimed and were replaced: order fulfillment status stepper
(Commerce's OrderTrackingTimeline; Logistics' OrderTrackerSteps), buyer
message preview row (Messaging family's inbox rows), payout summary card
(Finance's balance-card / payment-schedule-list), seller rating breakdown
bars (the catalog's ReviewSummary), promo boost budget slider (a fourth
slider-with-output next to UsagePriceSlider, RangeSliderInput and
DeliveryRadiusSlider would be a look-alike) and listing performance mini
stats (generic stat tiles: StatCard, ImpactStatTile).

## Components
ListingQualityMeter, PhotoGridUploader, PriceSuggestionChip,
InventoryStockRow, ShippingLabelCard, ReturnRequestRow, OfferFromBuyerRow,
SellerVacationCard, ListingRenewalCard, BulkPriceEditCard,
DispatchReminderRow, DraftPublishCard.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Marketplace seller and listing UI`:

```ts
export { ListingQualityMeter, type ListingQualityMeterProps, type QualityTip } from "./components/listing-quality-meter";
export { PhotoGridUploader, type PhotoGridUploaderProps, type PhotoSlot } from "./components/photo-grid-uploader";
export { PriceSuggestionChip, type PriceSuggestionChipProps } from "./components/price-suggestion-chip";
export { InventoryStockRow, type InventoryStockRowProps, type StockItem } from "./components/inventory-stock-row";
export { ShippingLabelCard, type ShippingLabelCardProps } from "./components/shipping-label-card";
export { ReturnRequestRow, type ReturnRequestRowProps, type ReturnRequest } from "./components/return-request-row";
export { OfferFromBuyerRow, type OfferFromBuyerRowProps } from "./components/offer-from-buyer-row";
export { SellerVacationCard, type SellerVacationCardProps } from "./components/seller-vacation-card";
export { ListingRenewalCard, type ListingRenewalCardProps, type ExpiringListing } from "./components/listing-renewal-card";
export { BulkPriceEditCard, type BulkPriceEditCardProps, type PricedListing } from "./components/bulk-price-edit-card";
export { DispatchReminderRow, type DispatchReminderRowProps, type DispatchOrder } from "./components/dispatch-reminder-row";
export { DraftPublishCard, type DraftPublishCardProps, type PublishChecklistItem } from "./components/draft-publish-card";
```

- Docs entries: `app/docs/package/gallery-docs-marketplace-seller.ts`
  (`GALLERY_DOCS_MARKETPLACE_SELLER`) - spread into the docs data like the
  other `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-marketplace-seller.tsx`
  (`GALLERY_DEMOS_MARKETPLACE_SELLER`) - keyed by slug, one per component.
- Tests: `packages/react/tests/marketplace-seller-ui.test.tsx` (12 tests).

## Design decisions vs nearest neighbors
- PhotoGridUploader is a marketplace cover-badge slot grid, not the generic
  SortableGrid / FilePreviewDropzone primitives.
- InventoryStockRow is seller-side stock rows with tones and restock;
  StockStepper edits one quantity and StockBadge is a static buyer badge.
- PriceSuggestionChip is a data-backed suggestion with a range bar; not a
  pricing calculator slider.
- ReturnRequestRow resolves a buyer's request; ReturnPolicyRow displays
  policy.
- DispatchReminderRow is a flat ship-by reminder list; DispatchBoardLane is
  a kanban lane.
- OfferFromBuyerRow negotiates a price; PriceDisplay just shows one.
- No new icons: reuses Check, Plus, ArrowLeft, ArrowRight, Download, Clock.

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
sample data as default props, tone tokens only, tabular-nums on amounts,
en-IN grouping with the Rs prefix, aria roles (meter, switch, status,
progressbar-free ring) on the interactive parts.
