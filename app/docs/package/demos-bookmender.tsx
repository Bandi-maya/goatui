"use client";

import * as React from "react";
import {
  BookmenderFaultsRow, BookmenderGluesRow, BookmenderPapersRow, BookmenderClothsRow, BookmenderBoardsRow, BookmenderPressRow, BookmenderSpinesRow, BookmenderTearsRow, BookmenderLeavesRow, BookmenderReadyRow, BookmenderBonesRow, BookmenderWrapsRow,
} from "@goatui/react";

export const BOOKMENDER_DEMOS: Record<string, () => React.ReactElement> = {
  "bookmender-faults-row": () => <BookmenderFaultsRow kinds={[{ id: "a", label: "Hinge", books: 6 }, { id: "b", label: "Spine", books: 5 }, { id: "c", label: "Pages", books: 3 }]} />,
  "bookmender-glues-row": () => <BookmenderGluesRow kinds={[{ id: "a", label: "PVA", tubes: 6 }, { id: "b", label: "Paste", tubes: 4 }, { id: "c", label: "Hide", tubes: 2 }]} />,
  "bookmender-papers-row": () => <BookmenderPapersRow weights={[{ id: "a", gsm: 40, sheets: 30 }, { id: "b", gsm: 80, sheets: 20 }, { id: "c", gsm: 120, sheets: 10 }]} />,
  "bookmender-cloths-row": () => <BookmenderClothsRow cloths={[{ id: "a", label: "Navy", metres: 6 }, { id: "b", label: "Grey", metres: 5 }, { id: "c", label: "Red", metres: 3 }]} />,
  "bookmender-boards-row": () => <BookmenderBoardsRow thicknesses={[{ id: "a", mm: 1, sheets: 12 }, { id: "b", mm: 2, sheets: 8 }, { id: "c", mm: 3, sheets: 4 }]} />,
  "bookmender-press-row": () => <BookmenderPressRow used={3} slots={6} />,
  "bookmender-spines-row": () => <BookmenderSpinesRow done={4} booked={7} />,
  "bookmender-tears-row": () => <BookmenderTearsRow mended={5} found={8} />,
  "bookmender-leaves-row": () => <BookmenderLeavesRow set={9} leaves={14} />,
  "bookmender-ready-row": () => <BookmenderReadyRow books={[{ id: "a", label: "Atlas", mark: "QA76" }, { id: "b", label: "Herbal", mark: "RS12" }, { id: "c", label: "Hymns", mark: "ML03" }]} />,
  "bookmender-bones-row": () => <BookmenderBonesRow out={2} bones={5} />,
  "bookmender-wraps-row": () => <BookmenderWrapsRow wrapped={6} mended={9} />,
};
