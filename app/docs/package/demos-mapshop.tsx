"use client";

import * as React from "react";
import {
  MapshopScalesRow, MapshopRegionsRow, MapshopEditionsRow, MapshopFoldsRow, MapshopTubesRow, MapshopSeriesRow, MapshopGlobesRow, MapshopDrawersRow, MapshopUpdatesRow, MapshopPinsRow, MapshopCompassesRow, MapshopSurveysRow,
} from "@goatui/react";

export const MAPSHOP_DEMOS: Record<string, () => React.ReactElement> = {
  "mapshop-scales-row": () => <MapshopScalesRow scales={[{ id: "a", label: "1:25 000", maps: 12 }, { id: "b", label: "1:50 000", maps: 9 }, { id: "c", label: "1:100 000", maps: 3 }]} />,
  "mapshop-regions-row": () => <MapshopRegionsRow regions={[{ id: "a", label: "Wales", maps: 14 }, { id: "b", label: "Lakes", maps: 9 }, { id: "c", label: "Peaks", maps: 7 }]} />,
  "mapshop-editions-row": () => <MapshopEditionsRow current={9} older={4} />,
  "mapshop-folds-row": () => <MapshopFoldsRow folded={14} flat={6} />,
  "mapshop-tubes-row": () => <MapshopTubesRow lengths={[{ id: "a", cm: 40, tubes: 18 }, { id: "b", cm: 60, tubes: 15 }, { id: "c", cm: 90, tubes: 7 }]} />,
  "mapshop-series-row": () => <MapshopSeriesRow held={[1, 2, 3, 5, 6, 7, 9]} sheets={9} />,
  "mapshop-globes-row": () => <MapshopGlobesRow sizes={[{ id: "a", cm: 20, globes: 5 }, { id: "b", cm: 30, globes: 4 }, { id: "c", cm: 40, globes: 2 }]} />,
  "mapshop-drawers-row": () => <MapshopDrawersRow filled={6} drawers={10} />,
  "mapshop-updates-row": () => <MapshopUpdatesRow applied={9} logged={12} />,
  "mapshop-pins-row": () => <MapshopPinsRow colours={[{ id: "a", label: "Red", pins: 8 }, { id: "b", label: "Blue", pins: 6 }, { id: "c", label: "Green", pins: 4 }]} />,
  "mapshop-compasses-row": () => <MapshopCompassesRow types={[{ id: "a", label: "Baseplate", compasses: 9 }, { id: "b", label: "Lensatic", compasses: 6 }]} />,
  "mapshop-surveys-row": () => <MapshopSurveysRow maps={[{ id: "a", label: "Peaks", year: 1998 }, { id: "b", label: "Lakes", year: 2009 }, { id: "c", label: "Wales", year: 2021 }]} />,
};
