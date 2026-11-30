"use client";

import * as React from "react";
import {
  BakerycounterFlourRow, BakerycounterDozenRow, BakerycounterStampsRow, BakerycounterStarterRow, BakerycounterCoolingRow, BakerycounterCutoffRow, BakerycounterSeedsRow, BakerycounterWrapRow, BakerycounterPigeonRow, BakerycounterVersusRow, BakerycounterTabsRow, BakerycounterPayRow,
} from "@goatui/react";

export const BAKERYCOUNTER_DEMOS: Record<string, () => React.ReactElement> = {
  "bakerycounter-flour-row": () => <BakerycounterFlourRow sacks={[{ id: "a", label: "White", kg: 40 }, { id: "b", label: "Rye", kg: 15 }, { id: "c", label: "Spelt", kg: 20 }]} />,
  "bakerycounter-dozen-row": () => <BakerycounterDozenRow packed={9} />,
  "bakerycounter-stamps-row": () => <BakerycounterStampsRow stamps={7} />,
  "bakerycounter-starter-row": () => <BakerycounterStarterRow hours={5} interval={12} />,
  "bakerycounter-cooling-row": () => <BakerycounterCoolingRow racks={[{ id: "a", label: "Rack 1", cool: true }, { id: "b", label: "Rack 2", cool: true }, { id: "c", label: "Rack 3", cool: false }]} />,
  "bakerycounter-cutoff-row": () => <BakerycounterCutoffRow before={14} after={3} time="16:00" />,
  "bakerycounter-seeds-row": () => <BakerycounterSeedsRow jars={[{ id: "a", label: "Poppy", level: 80 }, { id: "b", label: "Sesame", level: 20 }, { id: "c", label: "Sunflower", level: 55 }]} />,
  "bakerycounter-wrap-row": () => <BakerycounterWrapRow left={18} roll={50} />,
  "bakerycounter-pigeon-row": () => <BakerycounterPigeonRow holes={[{ id: "a", letter: "A", filled: true }, { id: "b", letter: "B", filled: true }, { id: "c", letter: "C", filled: false }, { id: "d", letter: "D", filled: true }, { id: "e", letter: "E", filled: false }, { id: "f", letter: "F", filled: true }]} />,
  "bakerycounter-versus-row": () => <BakerycounterVersusRow today={120} yesterday={106} />,
  "bakerycounter-tabs-row": () => <BakerycounterTabsRow tabs={[{ id: "a", label: "Mrs Ames", owed: 18.5 }, { id: "b", label: "Mr Bell", owed: 12 }, { id: "c", label: "Cafe Lune", owed: 10.5 }]} />,
  "bakerycounter-pay-row": () => <BakerycounterPayRow cash={40} card={50} contactless={30} />,
};
