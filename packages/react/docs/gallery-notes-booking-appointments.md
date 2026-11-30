# Gallery migration notes: Booking and appointments for services

Twelve booking/appointment components for `@goatui/react`, all new designs
in the package's editorial card style. One named item was claimed and
replaced: the time slot grid is the calendar pickers worker's SlotGridPicker
(also Healthcare's BookingSlotPicker and Automotive's TestDriveSlotPicker);
ArrivalCheckinCard ships in its place.

## Components
ServicePickerCard, StaffPickerRow, BookingConfirmedCard,
RescheduleCancelRow, WaitlistOfferBanner, SessionPackTile, DepositDueCard,
IntakeStepHeader, NoShowFeeNotice, RebookChip, VisitReviewPrompt,
ArrivalCheckinCard.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Booking and appointments for services`:

```ts
export { ServicePickerCard, type ServicePickerCardProps, type ServiceOption } from "./components/service-picker-card";
export { StaffPickerRow, type StaffPickerRowProps, type StaffMember } from "./components/staff-picker-row";
export { BookingConfirmedCard, type BookingConfirmedCardProps, type BookingDetails } from "./components/booking-confirmed-card";
export { RescheduleCancelRow, type RescheduleCancelRowProps } from "./components/reschedule-cancel-row";
export { WaitlistOfferBanner, type WaitlistOfferBannerProps } from "./components/waitlist-offer-banner";
export { SessionPackTile, type SessionPackTileProps } from "./components/session-pack-tile";
export { DepositDueCard, type DepositDueCardProps } from "./components/deposit-due-card";
export { IntakeStepHeader, type IntakeStepHeaderProps } from "./components/intake-step-header";
export { NoShowFeeNotice, type NoShowFeeNoticeProps } from "./components/no-show-fee-notice";
export { RebookChip, type RebookChipProps } from "./components/rebook-chip";
export { VisitReviewPrompt, type VisitReviewPromptProps } from "./components/visit-review-prompt";
export { ArrivalCheckinCard, type ArrivalCheckinCardProps } from "./components/arrival-checkin-card";
```

- Docs entries: `app/docs/package/gallery-docs-booking-appointments.ts`
  (`GALLERY_DOCS_BOOKING_APPOINTMENTS`) - spread into the docs data like the
  other `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-booking-appointments.tsx`
  (`GALLERY_DEMOS_BOOKING_APPOINTMENTS`) - keyed by slug, one per component.
- Tests: `packages/react/tests/booking-appointments-ui.test.tsx` (12 tests).

## Design decisions vs nearest neighbors
- ServicePickerCard picks a service with duration/price; DurationPicker is a
  bare duration control and Commerce's cards sell products.
- StaffPickerRow is a scroll picker of person tiles, not an overlapping
  avatar stack (AssigneeStack, AvatarStackFan).
- BookingConfirmedCard is a success hero with calendar actions; Healthcare's
  AppointmentCard displays an appointment and Cards' ReservationCard is a
  restaurant reservation.
- VisitReviewPrompt is a quick post-visit prompt, not the Reviews family's
  composer forms or the Data-input RatingStarsInput control.
- DepositDueCard holds a slot with money; CreditApplyRow spends store credit.
- WaitlistOfferBanner is a claimable offer with expiry; AlertBanner is a
  plain notice.
- No new icons: reuses Clock, Check, Calendar, Globe, ArrowLeft, Refresh.

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
sample data as default props, tone tokens only, tabular-nums on amounts and
times, en-IN grouping with the Rs prefix, aria roles (radiogroup/radio,
status, progressbar, pressed) on the interactive parts.
