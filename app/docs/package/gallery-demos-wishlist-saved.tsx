"use client";

import * as React from "react";
import {
  ShareListCard, MoveToCartBar, CompareTray, StockAlertToggle,
  CollectionBoardTile, GiftRegistryProgress, BackInStockNotice, SavedFitProfile,
  PriceDropAlertCard, PriceHistoryCard, BundleSaveCard, RegistryThankYouTracker,
} from "@goatui/react";

export const GALLERY_DEMOS_WISHLIST_SAVED: Record<string, () => React.ReactElement> = {
  "share-list-card": () => <ShareListCard />,
  "move-to-cart-bar": () => <MoveToCartBar />,
  "compare-tray": () => <CompareTray />,
  "stock-alert-toggle": () => <StockAlertToggle />,
  "collection-board-tile": () => <CollectionBoardTile />,
  "gift-registry-progress": () => <GiftRegistryProgress />,
  "back-in-stock-notice": () => <BackInStockNotice />,
  "saved-fit-profile": () => <SavedFitProfile />,
  "price-drop-alert-card": () => <PriceDropAlertCard />,
  "price-history-card": () => <PriceHistoryCard />,
  "bundle-save-card": () => <BundleSaveCard />,
  "registry-thank-you-tracker": () => <RegistryThankYouTracker />,
};
