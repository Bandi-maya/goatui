# Gallery migration notes: Checkout and payment flow UI

Twelve checkout/payment components for `@goatui/react`, all new designs in
the package's editorial card style. Eight of the named items were already
claimed and were replaced: order summary sidebar, shipping method radio
cards, payment method selector, order confirmation hero, order timeline
status and promo/gift card row (the Commerce worker's OrderSummaryPanel,
ShippingOptionPicker, PaymentMethodPicker, OrderConfirmationCard,
OrderTrackingTimeline and CouponInput), address form block with autocomplete
(the Forms worker's SmartAddressForm / ShippingAddressForm) and saved cards
list (this package's own PaymentMethodsCard).

## Components
CardNumberField, ExpressCheckoutRow, SecureCheckoutStrip, InvoiceDownloadRow,
InstallmentPlanPicker, CheckoutAddonsList, GiftOptionsCard, CreditApplyRow,
SplitPaymentPanel, AddressConfirmCard, BankTransferCard, CodOptionCard.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Checkout and payment flow UI`:

```ts
export { CardNumberField, type CardNumberFieldProps, type CardBrand } from "./components/card-number-field";
export { ExpressCheckoutRow, type ExpressCheckoutRowProps, type ExpressOption } from "./components/express-checkout-row";
export { SecureCheckoutStrip, type SecureCheckoutStripProps, type TrustBadge } from "./components/secure-checkout-strip";
export { InvoiceDownloadRow, type InvoiceDownloadRowProps, type InvoiceFile } from "./components/invoice-download-row";
export { InstallmentPlanPicker, type InstallmentPlanPickerProps, type InstallmentPlan } from "./components/installment-plan-picker";
export { CheckoutAddonsList, type CheckoutAddonsListProps, type CheckoutAddon } from "./components/checkout-addons-list";
export { GiftOptionsCard, type GiftOptionsCardProps, type GiftOptions } from "./components/gift-options-card";
export { CreditApplyRow, type CreditApplyRowProps } from "./components/credit-apply-row";
export { SplitPaymentPanel, type SplitPaymentPanelProps, type SplitMethod } from "./components/split-payment-panel";
export { AddressConfirmCard, type AddressConfirmCardProps, type AddressVersion } from "./components/address-confirm-card";
export { BankTransferCard, type BankTransferCardProps, type BankTransferDetails } from "./components/bank-transfer-card";
export { CodOptionCard, type CodOptionCardProps } from "./components/cod-option-card";
```

- Docs entries: `app/docs/package/gallery-docs-checkout-payment.ts`
  (`GALLERY_DOCS_CHECKOUT_PAYMENT`) - spread into the docs data like the
  other `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-checkout-payment.tsx`
  (`GALLERY_DEMOS_CHECKOUT_PAYMENT`) - keyed by slug, one per component.
- Tests: `packages/react/tests/checkout-payment-ui.test.tsx` (13 tests).

## Design decisions vs nearest neighbors
- CardNumberField is a focused input (brand detect + Luhn + 4-spacing), not
  the full card capture of PaymentMethodsCard or the visual CreditCardVisual.
- ExpressCheckoutRow is wallet-only express buttons, not PaymentMethodPicker's
  method chooser and not payment-tabs-form.
- AddressConfirmCard resolves an entered-vs-standardized mismatch; it is not
  an address form (SmartAddressForm) and not AddressBookPanel's saved list.
- SplitPaymentPanel allocates one total across two methods; Finance's
  SplitExpenseCard splits a past expense among people.
- CreditApplyRow applies store credit at checkout; not a promo/coupon input
  (Commerce's CouponInput).
- BankTransferCard and CodOptionCard are instruction/option cards for manual
  payment rails, not method pickers.
- No new icons: reuses Shield, File, Download, Check.

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
sample data as default props, tone tokens only, tabular-nums on amounts,
en-IN grouping with the Rs prefix, aria roles (radiogroup/radio, switch,
alert on the Luhn error) on the interactive parts.
