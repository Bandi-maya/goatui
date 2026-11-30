"use client";

import * as React from "react";
import {
  VinylshopBoothsRow, VinylshopNewinRow, VinylshopAllocationRow, VinylshopPicksRow, VinylshopCleaningRow, VinylshopTakingsRow, VinylshopStylusRow, VinylshopRestockRow, VinylshopVariantsRow, VinylshopFormatsRow, VinylshopOrdersRow, VinylshopFramesRow,
} from "@goatui/react";

export const VINYLSHOP_DEMOS: Record<string, () => React.ReactElement> = {
  "vinylshop-booths-row": () => <VinylshopBoothsRow booths={[{ id: "a", label: "Booth 1", inUse: true }, { id: "b", label: "Booth 2", inUse: false }, { id: "c", label: "Booth 3", inUse: true }]} />,
  "vinylshop-newin-row": () => <VinylshopNewinRow weeks={[{ id: "a", label: "Wk 1", added: 24 }, { id: "b", label: "Wk 2", added: 31 }, { id: "c", label: "Wk 3", added: 48 }, { id: "d", label: "Wk 4", added: 17 }]} />,
  "vinylshop-allocation-row": () => <VinylshopAllocationRow reserved={8} allocated={12} />,
  "vinylshop-picks-row": () => <VinylshopPicksRow staff={[{ id: "a", label: "Ana", picks: 6 }, { id: "b", label: "Raj", picks: 5 }, { id: "c", label: "Kim", picks: 3 }]} />,
  "vinylshop-cleaning-row": () => <VinylshopCleaningRow cleaned={6} batch={10} />,
  "vinylshop-takings-row": () => <VinylshopTakingsRow taken={420} target={600} />,
  "vinylshop-stylus-row": () => <VinylshopStylusRow hours={320} rated={500} />,
  "vinylshop-restock-row": () => <VinylshopRestockRow aisles={[{ id: "a", label: "Rock", done: true }, { id: "b", label: "Jazz", done: true }, { id: "c", label: "Soul", done: true }, { id: "d", label: "Folk", done: false }, { id: "e", label: "Soundtracks", done: false }]} />,
  "vinylshop-variants-row": () => <VinylshopVariantsRow variants={[{ id: "a", label: "Black", copies: 8 }, { id: "b", label: "Clear", copies: 4 }, { id: "c", label: "Marbled", copies: 2 }]} />,
  "vinylshop-formats-row": () => <VinylshopFormatsRow formats={[{ id: "a", label: "LP", count: 70 }, { id: "b", label: "7 inch", count: 28 }, { id: "c", label: "12 inch", count: 15 }, { id: "d", label: "Tape", count: 7 }]} />,
  "vinylshop-orders-row": () => <VinylshopOrdersRow waiting={5} packed={3} posted={8} />,
  "vinylshop-frames-row": () => <VinylshopFramesRow filled={7} slots={12} />,
};
