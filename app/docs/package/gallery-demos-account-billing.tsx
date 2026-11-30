"use client";

import * as React from "react";
import {
  CurrentPlanCard, PaymentMethodsCard, TeamMembersTable, ProfilePhotoCard,
  UpcomingInvoiceCard, SeatManagementCard, TaxIdCard, BillingContactsCard,
  FailedPaymentAlert, SpendingLimitCard, AutoRechargeCard, LanguageRegionCard,
} from "@goatui/react";

export const GALLERY_DEMOS_ACCOUNT_BILLING: Record<string, () => React.ReactElement> = {
  "current-plan-card": () => <CurrentPlanCard />,
  "payment-methods-card": () => <PaymentMethodsCard />,
  "team-members-table": () => <TeamMembersTable />,
  "profile-photo-card": () => <ProfilePhotoCard />,
  "upcoming-invoice-card": () => <UpcomingInvoiceCard />,
  "seat-management-card": () => <SeatManagementCard />,
  "tax-id-card": () => <TaxIdCard />,
  "billing-contacts-card": () => <BillingContactsCard />,
  "failed-payment-alert": () => <FailedPaymentAlert />,
  "spending-limit-card": () => <SpendingLimitCard />,
  "auto-recharge-card": () => <AutoRechargeCard />,
  "language-region-card": () => <LanguageRegionCard />,
};
