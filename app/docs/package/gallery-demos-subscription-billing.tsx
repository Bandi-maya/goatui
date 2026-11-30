"use client";

import * as React from "react";
import {
  ProrationConfirmCard, CancelReasonPicker, PauseSubscriptionCard, AddonToggleList,
  TrialEndingCard, RefundStatusCard, CardExpiryNotice, SubscriptionLinesCard,
  DowngradeLossCard, PaymentRetryTimeline, BillingEmailPrefs, WinbackOfferCard,
} from "@goatui/react";

export const GALLERY_DEMOS_SUBSCRIPTION_BILLING: Record<string, () => React.ReactElement> = {
  "proration-confirm-card": () => <ProrationConfirmCard />,
  "cancel-reason-picker": () => <CancelReasonPicker />,
  "pause-subscription-card": () => <PauseSubscriptionCard />,
  "addon-toggle-list": () => <AddonToggleList />,
  "trial-ending-card": () => <TrialEndingCard />,
  "refund-status-card": () => <RefundStatusCard />,
  "card-expiry-notice": () => <CardExpiryNotice />,
  "subscription-lines-card": () => <SubscriptionLinesCard />,
  "downgrade-loss-card": () => <DowngradeLossCard />,
  "payment-retry-timeline": () => <PaymentRetryTimeline />,
  "billing-email-prefs": () => <BillingEmailPrefs />,
  "winback-offer-card": () => <WinbackOfferCard />,
};
