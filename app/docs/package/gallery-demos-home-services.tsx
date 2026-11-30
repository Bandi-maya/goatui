"use client";

import * as React from "react";
import {
  ServiceAreaCheck, QuoteRequestStepCard, BeforeAfterPairCard, EmergencyCallBanner,
  LicenseVerificationCard, QuoteValidityRow, RecurringServiceCard, ServiceGuaranteeCard,
  BusinessHoursCard, PreferredTechnicianRow, QuoteCompareCard, VisitPrepCard,
} from "@goatui/react";

export const GALLERY_DEMOS_HOME_SERVICES: Record<string, () => React.ReactElement> = {
  "service-area-check": () => <ServiceAreaCheck />,
  "quote-request-step-card": () => <QuoteRequestStepCard />,
  "before-after-pair-card": () => <BeforeAfterPairCard />,
  "emergency-call-banner": () => <EmergencyCallBanner />,
  "license-verification-card": () => <LicenseVerificationCard />,
  "quote-validity-row": () => <QuoteValidityRow />,
  "recurring-service-card": () => <RecurringServiceCard />,
  "service-guarantee-card": () => <ServiceGuaranteeCard />,
  "business-hours-card": () => <BusinessHoursCard />,
  "preferred-technician-row": () => <PreferredTechnicianRow />,
  "quote-compare-card": () => <QuoteCompareCard />,
  "visit-prep-card": () => <VisitPrepCard />,
};
