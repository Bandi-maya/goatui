"use client";

import * as React from "react";
import {
  HallbookingWindowRow, HallbookingGuestsRow, HallbookingChairsRow, HallbookingTablesRow, HallbookingSetupRow, HallbookingFeeRow, HallbookingDepositRow, HallbookingKeysRow, HallbookingCurfewRow, HallbookingTidyRow, HallbookingWeekRow, HallbookingHoldRow,
} from "@goatui/react";

export const HALLBOOKING_DEMOS: Record<string, () => React.ReactElement> = {
  "hallbooking-window-row": () => <HallbookingWindowRow openMin={480} closeMin={1380} startMin={1080} endMin={1350} />,
  "hallbooking-guests-row": () => <HallbookingGuestsRow guests={80} capacity={100} />,
  "hallbooking-chairs-row": () => <HallbookingChairsRow set={60} needed={80} />,
  "hallbooking-tables-row": () => <HallbookingTablesRow kinds={[{ id: "a", label: "Trestle", count: 6 }, { id: "b", label: "Round", count: 2 }]} />,
  "hallbooking-setup-row": () => <HallbookingSetupRow layouts={["Theatre", "Cabaret", "Boardroom"]} chosen={1} />,
  "hallbooking-fee-row": () => <HallbookingFeeRow rate={20} hours={4} extras={[{ id: "a", label: "Urn", price: 7.5, qty: 2 }]} />,
  "hallbooking-deposit-row": () => <HallbookingDepositRow paid={50} asked={100} />,
  "hallbooking-keys-row": () => <HallbookingKeysRow out={2} keys={3} />,
  "hallbooking-curfew-row": () => <HallbookingCurfewRow finishMin={1350} curfewMin={1380} />,
  "hallbooking-tidy-row": () => <HallbookingTidyRow tasks={[{ id: "a", label: "Floor", done: true }, { id: "b", label: "Tables", done: true }, { id: "c", label: "Kitchen", done: true }, { id: "d", label: "Bins", done: false }, { id: "e", label: "Lights", done: false }]} />,
  "hallbooking-week-row": () => <HallbookingWeekRow booked={[true, false, true, true, false, true, false]} />,
  "hallbooking-hold-row": () => <HallbookingHoldRow daysLeft={2} holdDays={7} />,
};
