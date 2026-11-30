# Gallery migration notes: Subscription and account billing management UI

Twelve subscription/billing-management components for `@goatui/react`, all
new designs in the package's editorial card style. Seven of the named items
were already claimed and were replaced, five by this package's own account
billing batch: payment failed dunning banner (FailedPaymentAlert), seat
management row (SeatManagementCard), tax ID field (TaxIdCard), billing
contact card (BillingContactsCard) and upcoming invoice preview
(UpcomingInvoiceCard); plus billing history row with download
(InvoiceDownloadRow from the checkout batch; Finance's invoice-list-panel)
and usage-based meter tile (Dashboard's UsageMeterPanel).

## Components
ProrationConfirmCard, CancelReasonPicker, PauseSubscriptionCard,
AddonToggleList, TrialEndingCard, RefundStatusCard, CardExpiryNotice,
SubscriptionLinesCard, DowngradeLossCard, PaymentRetryTimeline,
BillingEmailPrefs, WinbackOfferCard.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Subscription and account billing management UI`:

```ts
export { ProrationConfirmCard, type ProrationConfirmCardProps, type ProrationLine } from "./components/proration-confirm-card";
export { CancelReasonPicker, type CancelReasonPickerProps, type CancelReason } from "./components/cancel-reason-picker";
export { PauseSubscriptionCard, type PauseSubscriptionCardProps, type PauseDuration } from "./components/pause-subscription-card";
export { AddonToggleList, type AddonToggleListProps, type SubscriptionAddon } from "./components/addon-toggle-list";
export { TrialEndingCard, type TrialEndingCardProps } from "./components/trial-ending-card";
export { RefundStatusCard, type RefundStatusCardProps, type RefundStage } from "./components/refund-status-card";
export { CardExpiryNotice, type CardExpiryNoticeProps } from "./components/card-expiry-notice";
export { SubscriptionLinesCard, type SubscriptionLinesCardProps, type SubscriptionLine } from "./components/subscription-lines-card";
export { DowngradeLossCard, type DowngradeLossCardProps, type DowngradeLoss } from "./components/downgrade-loss-card";
export { PaymentRetryTimeline, type PaymentRetryTimelineProps, type RetryAttempt } from "./components/payment-retry-timeline";
export { BillingEmailPrefs, type BillingEmailPrefsProps, type BillingEmailPref } from "./components/billing-email-prefs";
export { WinbackOfferCard, type WinbackOfferCardProps } from "./components/winback-offer-card";
```

- Docs entries: `app/docs/package/gallery-docs-subscription-billing.ts`
  (`GALLERY_DOCS_SUBSCRIPTION_BILLING`) - spread into the docs data like the
  other `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-subscription-billing.tsx`
  (`GALLERY_DEMOS_SUBSCRIPTION_BILLING`) - keyed by slug, one per component.
- Tests: `packages/react/tests/subscription-billing-ui.test.tsx` (13 tests).

## Design decisions vs nearest neighbors
- ProrationConfirmCard is a change-confirmation with money math, not
  Pricing's plan-selection cards (PricingCards, PlanToggle) and not
  CurrentPlanCard's current-state display.
- AddonToggleList carries recurring per-month switches; CheckoutAddonsList
  is one-time order addons with checkboxes.
- PaymentRetryTimeline is a schedule of retry attempts, not the
  FailedPaymentAlert banner and not Commerce's OrderTrackingTimeline.
- RefundStatusCard tracks money coming back; OrderTrackingTimeline tracks a
  parcel.
- CardExpiryNotice warns about a card that will expire; FailedPaymentAlert
  reports a charge that already failed.
- CancelReasonPicker, PauseSubscriptionCard, WinbackOfferCard and
  DowngradeLossCard are cancel-flow steps; Legal's AccountDeletionFlow
  deletes the account itself.
- No new icons: reuses Check, X, Clock.

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
sample data as default props, tone tokens only, tabular-nums on amounts,
en-IN grouping with the Rs prefix, aria roles (radiogroup/radio, switch,
alert, status) on the interactive parts.
