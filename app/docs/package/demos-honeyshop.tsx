"use client";

import * as React from "react";
import {
  HoneyshopVarietiesRow, HoneyshopRefillsRow, HoneyshopCombsRow, HoneyshopWaxbarsRow, HoneyshopGiftboxesRow, HoneyshopSpoonsRow, HoneyshopCrystalRow, HoneyshopLidsRow, HoneyshopSecondsRow, HoneyshopStrainRow, HoneyshopMeadRow, HoneyshopToursRow,
} from "@goatui/react";

export const HONEYSHOP_DEMOS: Record<string, () => React.ReactElement> = {
  "honeyshop-varieties-row": () => <HoneyshopVarietiesRow varieties={[{ id: "a", label: "Heather", jars: 9 }, { id: "b", label: "Clover", jars: 7 }, { id: "c", label: "Acacia", jars: 5 }]} />,
  "honeyshop-refills-row": () => <HoneyshopRefillsRow level={12} capacity={20} />,
  "honeyshop-combs-row": () => <HoneyshopCombsRow cut={12} boxed={8} />,
  "honeyshop-waxbars-row": () => <HoneyshopWaxbarsRow weights={[{ id: "a", label: "50 g", bars: 6 }, { id: "b", label: "100 g", bars: 8 }, { id: "c", label: "250 g", bars: 2 }]} />,
  "honeyshop-giftboxes-row": () => <HoneyshopGiftboxesRow packed={5} ordered={8} />,
  "honeyshop-spoons-row": () => <HoneyshopSpoonsRow used={12} />,
  "honeyshop-crystal-row": () => <HoneyshopCrystalRow runny={9} set={5} />,
  "honeyshop-lids-row": () => <HoneyshopLidsRow sizes={[{ id: "a", label: "43 mm", count: 120 }, { id: "b", label: "63 mm", count: 48 }, { id: "c", label: "82 mm", count: 0 }]} />,
  "honeyshop-seconds-row": () => <HoneyshopSecondsRow first={18} seconds={3} />,
  "honeyshop-strain-row": () => <HoneyshopStrainRow strained={8} settled={5} jarred={3} />,
  "honeyshop-mead-row": () => <HoneyshopMeadRow young={6} ageing={9} ready={4} />,
  "honeyshop-tours-row": () => <HoneyshopToursRow slots={[{ id: "a", label: "10 am", booked: 4, places: 6 }, { id: "b", label: "2 pm", booked: 3, places: 6 }]} />,
};
