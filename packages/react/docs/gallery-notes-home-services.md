# Gallery migration: Home services and local business UI (12)

Twelve prop-driven components for home-services / local-business flows, written to the
package conventions in `docs/api-conventions.md`: forwardRef, token-only Tailwind,
`cn()` last in class merging, typed props with gallery sample data as defaults, and
tabular-nums en-IN (`Rs 5,400`) formatting on money.

## Components

| Component | What it does |
| --- | --- |
| `ServiceAreaCheck` | PIN/ZIP coverage check with covered/waitlist feedback and earliest visit |
| `QuoteRequestStepCard` | Quote-request flow step with progress bar, instructions, photo count, continue |
| `BeforeAfterPairCard` | Labeled before/after photo pair side by side with job + service tag |
| `EmergencyCallBanner` | `role="alert"` emergency banner with 24/7 call-now CTA |
| `LicenseVerificationCard` | Licensed/insured credentials with references and verified checks |
| `QuoteValidityRow` | Quote amount + days-left notice with accept-quote action |
| `RecurringServiceCard` | Repeat-the-service frequency picker with savings tags and next visit |
| `ServiceGuaranteeCard` | Fix-free guarantee window with a claim action |
| `BusinessHoursCard` | Weekly hours with open-now indicator and closed-day styling |
| `PreferredTechnicianRow` | `role="switch"` toggle to request the same technician again |
| `QuoteCompareCard` | Multi-vendor quote comparison with lowest tag and single-select |
| `VisitPrepCard` | Before-your-visit checklist with the appointment line |

## Named items skipped as claimed / look-alikes

- Estimate line items with total and tax — Commerce's OrderSummaryPanel + SubscriptionLinesCard
- Invoice paid receipt card — Cards' InvoiceCard + InvoiceDownloadRow
- Job status tracker (technician en route) — Commerce's OrderTrackingTimeline + Maps' LiveTrackingCard
- Customer review snippet with job tag — Reviews family (ReviewRatingCard/ReviewSummary)
- Availability day chips with price surcharge — HashtagChipRow selectable-chips design
- Warranty badge row — SecureCheckoutStrip badge-strip design
- Technician profile card with badges — Cards' ProfileCard + Healthcare's CareTeamCard
- Maintenance reminder schedule row — Logistics' VehicleMaintenanceDueCard

## Docs

- `app/docs/package/gallery-docs-home-services.ts` — `GALLERY_DOCS_HOME_SERVICES` (12 entries with props tables)
- `app/docs/package/gallery-demos-home-services.tsx` — `GALLERY_DEMOS_HOME_SERVICES` (12 default demos)

## Paste-ready export block

```ts
// Gallery migration: Home services and local business UI
export * from "./components/service-area-check"
export * from "./components/quote-request-step-card"
export * from "./components/before-after-pair-card"
export * from "./components/emergency-call-banner"
export * from "./components/license-verification-card"
export * from "./components/quote-validity-row"
export * from "./components/recurring-service-card"
export * from "./components/service-guarantee-card"
export * from "./components/business-hours-card"
export * from "./components/preferred-technician-row"
export * from "./components/quote-compare-card"
export * from "./components/visit-prep-card"
```

## Tests

`packages/react/tests/home-services-ui.test.tsx` — 13 tests: covered/uncovered PIN paths,
step progress + photo count, before/after labels, alert role + call CTA, credentials,
en-IN amount + days left + accept, frequency default + change, guarantee window + claim,
open-now + hours rows, switch toggle, lowest-quote tag + select, prep steps.
