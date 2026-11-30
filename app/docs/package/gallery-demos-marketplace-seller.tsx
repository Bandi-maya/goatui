"use client";

import * as React from "react";
import {
  ListingQualityMeter, PhotoGridUploader, PriceSuggestionChip, InventoryStockRow,
  ShippingLabelCard, ReturnRequestRow, OfferFromBuyerRow, SellerVacationCard,
  ListingRenewalCard, BulkPriceEditCard, DispatchReminderRow, DraftPublishCard,
} from "@goatui/react";

export const GALLERY_DEMOS_MARKETPLACE_SELLER: Record<string, () => React.ReactElement> = {
  "listing-quality-meter": () => <ListingQualityMeter />,
  "photo-grid-uploader": () => <PhotoGridUploader />,
  "price-suggestion-chip": () => <PriceSuggestionChip />,
  "inventory-stock-row": () => <InventoryStockRow />,
  "shipping-label-card": () => <ShippingLabelCard />,
  "return-request-row": () => <ReturnRequestRow />,
  "offer-from-buyer-row": () => <OfferFromBuyerRow />,
  "seller-vacation-card": () => <SellerVacationCard />,
  "listing-renewal-card": () => <ListingRenewalCard />,
  "bulk-price-edit-card": () => <BulkPriceEditCard />,
  "dispatch-reminder-row": () => <DispatchReminderRow />,
  "draft-publish-card": () => <DraftPublishCard />,
};
