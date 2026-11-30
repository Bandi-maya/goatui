"use client";

import * as React from "react";
import {
  KnitcircleRollRow, KnitcircleNewbiesRow, KnitcircleLibraryRow, KnitcircleCharityRow, KnitcircleRaffleRow, KnitcirclePotRow, KnitcircleShowtellRow, KnitcircleLoansRow, KnitcircleTallyRow, KnitcircleMeetsRow, KnitcircleMixRow, KnitcircleCourseRow,
} from "@goatui/react";

export const KNITCIRCLE_DEMOS: Record<string, () => React.ReactElement> = {
  "knitcircle-roll-row": () => <KnitcircleRollRow weeks={[{ id: "a", label: "Wk 1", present: 9 }, { id: "b", label: "Wk 2", present: 14 }, { id: "c", label: "Wk 3", present: 8 }, { id: "d", label: "Wk 4", present: 7 }]} />,
  "knitcircle-newbies-row": () => <KnitcircleNewbiesRow first={3} regulars={11} />,
  "knitcircle-library-row": () => <KnitcircleLibraryRow shelf={12} out={5} />,
  "knitcircle-charity-row": () => <KnitcircleCharityRow made={34} target={50} item="hats" />,
  "knitcircle-raffle-row": () => <KnitcircleRaffleRow sold={30} printed={50} />,
  "knitcircle-pot-row": () => <KnitcirclePotRow collected={42} target={60} />,
  "knitcircle-showtell-row": () => <KnitcircleShowtellRow slots={[{ id: "a", label: "Ana", shown: true }, { id: "b", label: "Raj", shown: true }, { id: "c", label: "Kim", shown: false }, { id: "d", label: "Lee", shown: false }]} />,
  "knitcircle-loans-row": () => <KnitcircleLoansRow kinds={[{ id: "a", label: "Needles", out: 5, total: 12 }, { id: "b", label: "Hooks", out: 3, total: 8 }, { id: "c", label: "Cables", out: 1, total: 4 }]} />,
  "knitcircle-tally-row": () => <KnitcircleTallyRow rows={17} />,
  "knitcircle-meets-row": () => <KnitcircleMeetsRow dates={[{ id: "a", label: "6 Mar", state: "held" }, { id: "b", label: "13 Mar", state: "held" }, { id: "c", label: "20 Mar", state: "cancelled" }, { id: "d", label: "27 Mar", state: "planned" }]} />,
  "knitcircle-mix-row": () => <KnitcircleMixRow kinds={[{ id: "a", label: "Socks", count: 8 }, { id: "b", label: "Shawls", count: 5 }, { id: "c", label: "Hats", count: 5 }, { id: "d", label: "Toys", count: 3 }]} />,
  "knitcircle-course-row": () => <KnitcircleCourseRow done={3} sessions={6} />,
};
