"use client";

import * as React from "react";
import {
  TuckshopSlotsRow, TuckshopChillRow, TuckshopPricesRow, TuckshopCoinsRow, TuckshopSellersRow, TuckshopCapsRow, TuckshopTokensRow, TuckshopBagsRow, TuckshopRotaRow, TuckshopWasteRow, TuckshopTakingsRow, TuckshopGapsRow,
} from "@goatui/react";

export const TUCKSHOP_DEMOS: Record<string, () => React.ReactElement> = {
  "tuckshop-slots-row": () => <TuckshopSlotsRow slots={[{ id: "a", label: "Break", open: true }, { id: "b", label: "Lunch", open: true }, { id: "c", label: "After", open: false }]} />,
  "tuckshop-chill-row": () => <TuckshopChillRow chilled={9} total={12} />,
  "tuckshop-prices-row": () => <TuckshopPricesRow items={[{ id: "a", label: "Apple", price: 0.5 }, { id: "b", label: "Juice", price: 1.2 }, { id: "c", label: "Toastie", price: 2.5 }, { id: "d", label: "Muffin", price: 1.8 }]} />,
  "tuckshop-coins-row": () => <TuckshopCoinsRow coins={[{ id: "a", label: "5c", value: 0.05, count: 40 }, { id: "b", label: "10c", value: 0.1, count: 30 }, { id: "c", label: "$1", value: 1, count: 12 }, { id: "d", label: "$2", value: 2, count: 3 }]} />,
  "tuckshop-sellers-row": () => <TuckshopSellersRow sellers={[{ id: "a", label: "Toastie", count: 40 }, { id: "b", label: "Juice", count: 35 }, { id: "c", label: "Muffin", count: 20 }]} />,
  "tuckshop-caps-row": () => <TuckshopCapsRow bought={2} cap={3} />,
  "tuckshop-tokens-row": () => <TuckshopTokensRow used={18} issued={25} />,
  "tuckshop-bags-row": () => <TuckshopBagsRow ready={12} ordered={20} />,
  "tuckshop-rota-row": () => <TuckshopRotaRow days={[{ id: "a", label: "Mon", have: 3, need: 3 }, { id: "b", label: "Tue", have: 2, need: 3 }, { id: "c", label: "Wed", have: 3, need: 3 }, { id: "d", label: "Thu", have: 4, need: 3 }, { id: "e", label: "Fri", have: 3, need: 3 }]} />,
  "tuckshop-waste-row": () => <TuckshopWasteRow days={[{ id: "a", label: "Mon", count: 1 }, { id: "b", label: "Tue", count: 0 }, { id: "c", label: "Wed", count: 3 }, { id: "d", label: "Thu", count: 2 }]} />,
  "tuckshop-takings-row": () => <TuckshopTakingsRow days={[{ id: "a", label: "Mon", amount: 38.5 }, { id: "b", label: "Tue", amount: 31 }, { id: "c", label: "Wed", amount: 40.5 }, { id: "d", label: "Thu", amount: 28 }, { id: "e", label: "Fri", amount: 52 }]} />,
  "tuckshop-gaps-row": () => <TuckshopGapsRow items={[{ id: "a", label: "Juice", left: 0 }, { id: "b", label: "Muffin", left: 3 }, { id: "c", label: "Apple", left: 5 }]} />,
};
