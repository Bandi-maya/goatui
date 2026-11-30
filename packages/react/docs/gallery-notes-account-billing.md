# Gallery migration notes: Account and billing settings UI

Twelve account/billing settings components for `@goatui/react`, all new
designs in the package's editorial card style. Six of the originally named
items were already claimed by other workers and were replaced: invoice table
(Finance's invoice-list-panel, Tables' invoice prim, Cards' InvoiceCard), API
keys list (Auth/Settings' SettingsApiKeysPanel), notification preferences
matrix (SettingsNotificationsPanel; the matrix grid itself is batch 9's
CheckboxMatrix), active sessions list (AuthSessionCard + this package's
DeviceSessionList), danger zone (SettingsDangerZone), standalone usage meter
(Dashboard widgets' UsageMeterPanel).

## Components
CurrentPlanCard, PaymentMethodsCard, TeamMembersTable, ProfilePhotoCard,
UpcomingInvoiceCard, SeatManagementCard, TaxIdCard, BillingContactsCard,
FailedPaymentAlert, SpendingLimitCard, AutoRechargeCard, LanguageRegionCard.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Account and billing settings UI`:

```ts
export { CurrentPlanCard, type CurrentPlanCardProps, type CurrentPlan } from "./components/current-plan-card";
export { PaymentMethodsCard, type PaymentMethodsCardProps, type SavedPaymentMethod } from "./components/payment-methods-card";
export { TeamMembersTable, type TeamMembersTableProps, type TeamMember, type MemberRole } from "./components/team-members-table";
export { ProfilePhotoCard, type ProfilePhotoCardProps } from "./components/profile-photo-card";
export { UpcomingInvoiceCard, type UpcomingInvoiceCardProps, type UpcomingInvoice, type UpcomingInvoiceLine } from "./components/upcoming-invoice-card";
export { SeatManagementCard, type SeatManagementCardProps } from "./components/seat-management-card";
export { TaxIdCard, type TaxIdCardProps, type TaxId } from "./components/tax-id-card";
export { BillingContactsCard, type BillingContactsCardProps, type BillingContact } from "./components/billing-contacts-card";
export { FailedPaymentAlert, type FailedPaymentAlertProps, type FailedPayment } from "./components/failed-payment-alert";
export { SpendingLimitCard, type SpendingLimitCardProps } from "./components/spending-limit-card";
export { AutoRechargeCard, type AutoRechargeCardProps, type AutoRechargeSettings } from "./components/auto-recharge-card";
export { LanguageRegionCard, type LanguageRegionCardProps, type LocaleSettings } from "./components/language-region-card";
```

- Docs entries: `app/docs/package/gallery-docs-account-billing.ts`
  (`GALLERY_DOCS_ACCOUNT_BILLING`) - spread into the docs data like the other
  `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-account-billing.tsx`
  (`GALLERY_DEMOS_ACCOUNT_BILLING`) - keyed by slug, one per component.
- Tests: `packages/react/tests/account-billing-ui.test.tsx` (13 tests).

## Design decisions vs nearest neighbors
- CurrentPlanCard is a horizontal account summary (price, renewal, chips,
  upgrade) - not PricingCard (marketing column), OnboardingPlanPicker
  (picker) or SubscriptionManagerCard (pause/cancel management).
- PaymentMethodsCard is a saved-methods list with default/remove - not
  PaymentMethodPicker (checkout selection), PaymentCard/CreditCardVisual
  (card art) or InsuranceCard (member/copay).
- TeamMembersTable is a members table with role selects - not UserInviteList
  (pending invites), RolesPermissionsPanel (permission switches) or
  TeamGrid/TeamMemberCards (marketing).
- UpcomingInvoiceCard previews the NEXT invoice with proration - not
  invoice-list-panel (past invoices).
- SpendingLimitCard is a single monthly cap with progress - not
  BudgetCategoryBars (per-category budgets) or UsageMeterPanel.
- ProfilePhotoCard is upload/remove of one avatar - not ProfileCardForm,
  ProfileSummaryCard or UploadProgressList.
- No new icons: reuses Check, Plus, Minus, Trash, ArrowRight, Calendar,
  Refresh, X, Globe. Credit-card, upload and warning glyphs are inline SVGs.

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
sample data as default props, tone tokens only (no palette colors),
tabular-nums on amounts, aria roles (progressbar, switch, alert) on the
interactive parts.
