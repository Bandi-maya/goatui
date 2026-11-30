"use client";

import * as React from "react";
import {
  TailorshopSeamsRow, TailorshopButtonsRow, TailorshopZipsRow, TailorshopLiningsRow, TailorshopCutsRow, TailorshopBastesRow, TailorshopCottonsRow, TailorshopLengthsRow, TailorshopTinsRow, TailorshopOffcutsRow, TailorshopDaysRow, TailorshopJobsRow,
} from "@goatui/react";

export const TAILORSHOP_DEMOS: Record<string, () => React.ReactElement> = {
  "tailorshop-seams-row": () => <TailorshopSeamsRow sewn={3} seams={5} />,
  "tailorshop-buttons-row": () => <TailorshopButtonsRow sewn={4} buttons={6} />,
  "tailorshop-zips-row": () => <TailorshopZipsRow fitted={2} zips={4} />,
  "tailorshop-linings-row": () => <TailorshopLiningsRow fitted={1} linings={3} />,
  "tailorshop-cuts-row": () => <TailorshopCutsRow made={5} cuts={8} />,
  "tailorshop-bastes-row": () => <TailorshopBastesRow done={3} runs={5} />,
  "tailorshop-cottons-row": () => <TailorshopCottonsRow reels={[{ id: "a", label: "Navy", reels: 6 }, { id: "b", label: "Black", reels: 5 }, { id: "c", label: "Cream", reels: 3 }]} />,
  "tailorshop-lengths-row": () => <TailorshopLengthsRow lengths={[{ id: "a", cm: 20, zips: 5 }, { id: "b", cm: 40, zips: 4 }, { id: "c", cm: 60, zips: 3 }]} />,
  "tailorshop-tins-row": () => <TailorshopTinsRow tins={[{ id: "a", mm: 10, tins: 4 }, { id: "b", mm: 18, tins: 3 }, { id: "c", mm: 25, tins: 2 }]} />,
  "tailorshop-offcuts-row": () => <TailorshopOffcutsRow offcuts={[{ id: "a", label: "Grey", metres: 4 }, { id: "b", label: "Navy", metres: 2 }, { id: "c", label: "Rust", metres: 2 }]} />,
  "tailorshop-days-row": () => <TailorshopDaysRow days={[{ id: "a", label: "Mon", jobs: 3 }, { id: "b", label: "Tue", jobs: 5 }, { id: "c", label: "Wed", jobs: 2 }, { id: "d", label: "Thu", jobs: 8 }]} />,
  "tailorshop-jobs-row": () => <TailorshopJobsRow kinds={[{ id: "a", label: "Hems", jobs: 6 }, { id: "b", label: "Taps", jobs: 4 }, { id: "c", label: "Zips", jobs: 2 }]} />,
};
