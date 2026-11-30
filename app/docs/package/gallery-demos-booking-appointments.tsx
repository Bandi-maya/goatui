"use client";

import * as React from "react";
import {
  ServicePickerCard, StaffPickerRow, BookingConfirmedCard, RescheduleCancelRow,
  WaitlistOfferBanner, SessionPackTile, DepositDueCard, IntakeStepHeader,
  NoShowFeeNotice, RebookChip, VisitReviewPrompt, ArrivalCheckinCard,
} from "@goatui/react";

export const GALLERY_DEMOS_BOOKING_APPOINTMENTS: Record<string, () => React.ReactElement> = {
  "service-picker-card": () => <ServicePickerCard />,
  "staff-picker-row": () => <StaffPickerRow />,
  "booking-confirmed-card": () => <BookingConfirmedCard />,
  "reschedule-cancel-row": () => <RescheduleCancelRow />,
  "waitlist-offer-banner": () => <WaitlistOfferBanner />,
  "session-pack-tile": () => <SessionPackTile />,
  "deposit-due-card": () => <DepositDueCard />,
  "intake-step-header": () => <IntakeStepHeader />,
  "no-show-fee-notice": () => <NoShowFeeNotice />,
  "rebook-chip": () => <RebookChip />,
  "visit-review-prompt": () => <VisitReviewPrompt />,
  "arrival-checkin-card": () => <ArrivalCheckinCard />,
};
