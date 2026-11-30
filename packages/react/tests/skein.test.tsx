import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkeinNeedRow } from "../src/components/skein-need-row";
import { SkeinLotRow } from "../src/components/skein-lot-row";
import { SkeinGaugeRow } from "../src/components/skein-gauge-row";
import { SkeinNeedleRow } from "../src/components/skein-needle-row";
import { SkeinWeightRow } from "../src/components/skein-weight-row";
import { SkeinFibreRow } from "../src/components/skein-fibre-row";
import { SkeinCareRow } from "../src/components/skein-care-row";
import { SkeinProgressRow } from "../src/components/skein-progress-row";
import { SkeinBasketRow } from "../src/components/skein-basket-row";
import { SkeinSwapRow } from "../src/components/skein-swap-row";
import { SkeinCastOnRow } from "../src/components/skein-caston-row";
import { SkeinDyeRow } from "../src/components/skein-dye-row";

const st = () => screen.getByRole("status").textContent;

describe("Skein family", () => {
  it("SkeinNeedRow shows its status", () => {
    render(<SkeinNeedRow needMetres={640} perSkeinMetres={200} skeins={4} />);
    expect(st()).toBe("Need 640 m, 4 skeins of 200 m give 800 m, 160 m spare");
  });
  it("SkeinLotRow shows its status", () => {
    render(<SkeinLotRow skeins={[{ id: "a", name: "Moss", lot: "A12" }, { id: "b", name: "Moss", lot: "A12" }, { id: "c", name: "Stone", lot: "B07" }]} />);
    expect(st()).toBe("2 dye lots across 3 skeins");
  });
  it("SkeinGaugeRow shows its status", () => {
    render(<SkeinGaugeRow measured={22} listed={20} tolerance={1} />);
    expect(st()).toBe("22 stitches over 10 cm, pattern lists 20, 2 over");
  });
  it("SkeinNeedleRow shows its status", () => {
    render(<SkeinNeedleRow defaultSelected="b" needles={[{ id: "a", mm: 4, left: 6 }, { id: "b", mm: 4.5, left: 2 }, { id: "c", mm: 5, left: 0 }]} />);
    expect(st()).toBe("4.5 mm needles");
  });
  it("SkeinWeightRow shows its status", () => {
    render(<SkeinWeightRow weight="Worsted" listed="DK" />);
    expect(st()).toBe("Worsted, pattern lists DK, 1 step heavier");
  });
  it("SkeinFibreRow shows its status", () => {
    render(<SkeinFibreRow fibres={[{ id: "a", name: "Merino", percent: 80 }, { id: "b", name: "Nylon", percent: 20 }]} />);
    expect(st()).toBe("Merino 80%, Nylon 20%");
  });
  it("SkeinCareRow shows its status", () => {
    render(<SkeinCareRow wash="hand" tumbleDry={false} />);
    expect(st()).toBe("Hand wash, do not tumble dry");
  });
  it("SkeinProgressRow shows its status", () => {
    render(<SkeinProgressRow rows={120} done={84} repeatRows={12} />);
    expect(st()).toBe("Row 84 of 120, 36 to go, 7 repeats done");
  });
  it("SkeinBasketRow shows its status", () => {
    render(<SkeinBasketRow price={9} discountFrom={5} discountPct={10} defaultCount={4} />);
    expect(st()).toBe("4 skeins, $36.00");
  });
  it("SkeinSwapRow shows its status", () => {
    render(<SkeinSwapRow listedMetres={200} offeredMetres={190} />);
    expect(st()).toBe("Offered 190 m per 100 g, pattern lists 200 m, 10 m fewer");
  });
  it("SkeinCastOnRow shows its status", () => {
    render(<SkeinCastOnRow widthCm={50} stitchesPer10={22} multiple={4} />);
    expect(st()).toBe("Cast on 112, 50 cm at 22 per 10 cm, multiple of 4");
  });
  it("SkeinDyeRow shows its status", () => {
    render(<SkeinDyeRow batches={[{ id: "a", name: "Heather", readyIn: 0 }, { id: "b", name: "Rust", readyIn: 0 }, { id: "c", name: "Teal", readyIn: 5 }]} />);
    expect(st()).toBe("2 of 3 batches ready");
  });
});
