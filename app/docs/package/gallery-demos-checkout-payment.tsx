"use client";

import * as React from "react";
import {
  CardNumberField, ExpressCheckoutRow, SecureCheckoutStrip, InvoiceDownloadRow,
  InstallmentPlanPicker, CheckoutAddonsList, GiftOptionsCard, CreditApplyRow,
  SplitPaymentPanel, AddressConfirmCard, BankTransferCard, CodOptionCard,
} from "@goatui/react";

export const GALLERY_DEMOS_CHECKOUT_PAYMENT: Record<string, () => React.ReactElement> = {
  "card-number-field": () => <CardNumberField />,
  "express-checkout-row": () => <ExpressCheckoutRow />,
  "secure-checkout-strip": () => <SecureCheckoutStrip />,
  "invoice-download-row": () => <InvoiceDownloadRow />,
  "installment-plan-picker": () => <InstallmentPlanPicker />,
  "checkout-addons-list": () => <CheckoutAddonsList />,
  "gift-options-card": () => <GiftOptionsCard />,
  "credit-apply-row": () => <CreditApplyRow />,
  "split-payment-panel": () => <SplitPaymentPanel />,
  "address-confirm-card": () => <AddressConfirmCard />,
  "bank-transfer-card": () => <BankTransferCard />,
  "cod-option-card": () => <CodOptionCard />,
};
