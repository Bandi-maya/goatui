"use client";

import * as React from "react";
import {
  PickuphatchReadyRow, PickuphatchWaitRow, PickuphatchHeldRow, PickuphatchTicketRow, PickuphatchBagRow, PickuphatchFillRow, PickuphatchCopayRow, PickuphatchTempRow, PickuphatchStockRow, PickuphatchHoursRow, PickuphatchLanesRow, PickuphatchVerifyRow,
} from "@goatui/react";

export const PICKUPHATCH_DEMOS: Record<string, () => React.ReactElement> = {
  "pickuphatch-ready-row": () => <PickuphatchReadyRow ready={14} orders={20} />,
  "pickuphatch-wait-row": () => <PickuphatchWaitRow waited={8} quotedMin={15} />,
  "pickuphatch-held-row": () => <PickuphatchHeldRow days={3} holdDays={7} />,
  "pickuphatch-ticket-row": () => <PickuphatchTicketRow serving={41} mine={44} />,
  "pickuphatch-bag-row": () => <PickuphatchBagRow items={[{ id: "a", label: "Order 1", packed: true }, { id: "b", label: "Order 2", packed: true }, { id: "c", label: "Order 3", packed: false }, { id: "d", label: "Order 4", packed: true }]} />,
  "pickuphatch-fill-row": () => <PickuphatchFillRow filled={28} ordered={30} />,
  "pickuphatch-copay-row": () => <PickuphatchCopayRow lines={[{ id: "a", label: "Item A", price: 12, qty: 3 }, { id: "b", label: "Item B", price: 4.5, qty: 2 }]} covered={30} />,
  "pickuphatch-temp-row": () => <PickuphatchTempRow value={4.5} low={2} high={8} />,
  "pickuphatch-stock-row": () => <PickuphatchStockRow packs={12} lineAt={9} />,
  "pickuphatch-hours-row": () => <PickuphatchHoursRow openMin={540} closeMin={1050} nowMin={890} />,
  "pickuphatch-lanes-row": () => <PickuphatchLanesRow open={2} hatches={3} />,
  "pickuphatch-verify-row": () => <PickuphatchVerifyRow steps={[{ id: "a", label: "Name read", done: true }, { id: "b", label: "Bag matched", done: true }, { id: "c", label: "Handed over", done: false }]} />,
};
