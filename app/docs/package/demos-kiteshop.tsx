"use client";

import * as React from "react";
import {
  KiteshopKindsRow, KiteshopSpansRow, KiteshopSparsRow, KiteshopRipstopRow, KiteshopTailsRow, KiteshopReelsRow, KiteshopBarsRow, KiteshopPanelsRow, KiteshopBuildsRow, KiteshopPartsRow, KiteshopFairsRow, KiteshopStakesRow,
} from "@goatui/react";

export const KITESHOP_DEMOS: Record<string, () => React.ReactElement> = {
  "kiteshop-kinds-row": () => <KiteshopKindsRow kinds={[{ id: "a", label: "Delta", kites: 11 }, { id: "b", label: "Diamond", kites: 8 }, { id: "c", label: "Box", kites: 5 }]} />,
  "kiteshop-spans-row": () => <KiteshopSpansRow spans={[{ id: "a", cm: 60, kites: 6 }, { id: "b", cm: 120, kites: 9 }, { id: "c", cm: 240, kites: 3 }]} />,
  "kiteshop-spars-row": () => <KiteshopSparsRow materials={[{ id: "a", label: "Carbon", spars: 18 }, { id: "b", label: "Glass", spars: 14 }, { id: "c", label: "Dowel", spars: 8 }]} />,
  "kiteshop-ripstop-row": () => <KiteshopRipstopRow rolls={[{ id: "a", label: "Red", metres: 40 }, { id: "b", label: "White", metres: 30 }, { id: "c", label: "Teal", metres: 15 }]} />,
  "kiteshop-tails-row": () => <KiteshopTailsRow lengths={[{ id: "a", cm: 100, tails: 9 }, { id: "b", cm: 200, tails: 8 }, { id: "c", cm: 300, tails: 5 }]} />,
  "kiteshop-reels-row": () => <KiteshopReelsRow strengths={[{ id: "a", kg: 10, reels: 9 }, { id: "b", kg: 25, reels: 7 }, { id: "c", kg: 50, reels: 4 }]} />,
  "kiteshop-bars-row": () => <KiteshopBarsRow twoLine={8} fourLine={3} />,
  "kiteshop-panels-row": () => <KiteshopPanelsRow cut={18} panels={24} />,
  "kiteshop-builds-row": () => <KiteshopBuildsRow waiting={4} building={2} ready={5} />,
  "kiteshop-parts-row": () => <KiteshopPartsRow total={11} missing={["bridle ring", "line"]} />,
  "kiteshop-fairs-row": () => <KiteshopFairsRow fairs={[{ id: "a", label: "Beach Day", day: "14 June" }, { id: "b", label: "Hill Fair", day: "2 July" }, { id: "c", label: "Harbour Fly", day: "20 Aug" }]} />,
  "kiteshop-stakes-row": () => <KiteshopStakesRow types={[{ id: "a", label: "Sand", stakes: 14 }, { id: "b", label: "Turf", stakes: 10 }, { id: "c", label: "Snow", stakes: 6 }]} />,
};
