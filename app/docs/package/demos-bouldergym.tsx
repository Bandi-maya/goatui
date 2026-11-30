"use client";

import * as React from "react";
import {
  BouldergymSendsRow, BouldergymResetsRow, BouldergymChalkRow, BouldergymInductionRow, BouldergymWallmapRow, BouldergymProblemsRow, BouldergymPartiesRow, BouldergymStreakRow, BouldergymBelaytestRow, BouldergymBoardsRow, BouldergymSettersRow, BouldergymJuniorsRow,
} from "@goatui/react";

export const BOULDERGYM_DEMOS: Record<string, () => React.ReactElement> = {
  "bouldergym-sends-row": () => <BouldergymSendsRow sends={12} attempts={30} />,
  "bouldergym-resets-row": () => <BouldergymResetsRow sections={[{ id: "a", label: "North", done: true }, { id: "b", label: "Cave", done: true }, { id: "c", label: "Slab", done: false }, { id: "d", label: "Arch", done: false }]} />,
  "bouldergym-chalk-row": () => <BouldergymChalkRow bins={[{ id: "a", label: "Bin 1", level: "full" }, { id: "b", label: "Bin 2", level: "low" }, { id: "c", label: "Bin 3", level: "empty" }]} />,
  "bouldergym-induction-row": () => <BouldergymInductionRow done={5} booked={8} />,
  "bouldergym-wallmap-row": () => <BouldergymWallmapRow sections={[{ id: "a", label: "North", state: "open" }, { id: "b", label: "Cave", state: "open" }, { id: "c", label: "Slab", state: "closed" }, { id: "d", label: "Arch", state: "resetting" }]} />,
  "bouldergym-problems-row": () => <BouldergymProblemsRow sections={[{ id: "a", label: "North", problems: 14 }, { id: "b", label: "Cave", problems: 9 }, { id: "c", label: "Slab", problems: 8 }, { id: "d", label: "Arch", problems: 7 }]} />,
  "bouldergym-parties-row": () => <BouldergymPartiesRow days={[{ id: "a", label: "Sat", booked: 3, rooms: 4 }, { id: "b", label: "Sun", booked: 1, rooms: 4 }]} />,
  "bouldergym-streak-row": () => <BouldergymStreakRow weeks={5} best={9} />,
  "bouldergym-belaytest-row": () => <BouldergymBelaytestRow passed={7} taken={9} />,
  "bouldergym-boards-row": () => <BouldergymBoardsRow boards={[{ id: "a", label: "Hang", inUse: true }, { id: "b", label: "Campus", inUse: false }, { id: "c", label: "Spray", inUse: true }]} />,
  "bouldergym-setters-row": () => <BouldergymSettersRow setters={[{ id: "a", label: "Ana", start: 8, end: 14 }, { id: "b", label: "Raj", start: 9, end: 16 }, { id: "c", label: "Kim", start: 12, end: 16 }]} />,
  "bouldergym-juniors-row": () => <BouldergymJuniorsRow taken={8} places={10} />,
};
