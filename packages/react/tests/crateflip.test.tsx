import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CrateflipGradeRow } from "../src/components/crateflip-grade-row";
import { CrateflipSideRow } from "../src/components/crateflip-side-row";
import { CrateflipMailerRow } from "../src/components/crateflip-mailer-row";
import { CrateflipPressRow } from "../src/components/crateflip-press-row";
import { CrateflipTradeRow } from "../src/components/crateflip-trade-row";
import { CrateflipHoldRow } from "../src/components/crateflip-hold-row";
import { CrateflipBinRow } from "../src/components/crateflip-bin-row";
import { CrateflipPriceRow } from "../src/components/crateflip-price-row";
import { CrateflipWantRow } from "../src/components/crateflip-want-row";
import { CrateflipSpinRow } from "../src/components/crateflip-spin-row";
import { CrateflipCopiesRow } from "../src/components/crateflip-copies-row";
import { CrateflipRpmRow } from "../src/components/crateflip-rpm-row";

const st = () => screen.getByRole("status").textContent;

describe("Crateflip family", () => {
  it("Grade", () => { render(<CrateflipGradeRow sleeve={3} disc={4} />); expect(st()).toBe("Sleeve VG+, disc NM, disc above sleeve"); });
  it("Grade match", () => { render(<CrateflipGradeRow sleeve={2} disc={2} />); expect(st()).toBe("Sleeve VG, disc VG, grades match"); });
  it("Grade below", () => { render(<CrateflipGradeRow sleeve={4} disc={2} />); expect(st()).toBe("Sleeve NM, disc VG, disc below sleeve"); });
  it("Side", () => { render(<CrateflipSideRow side="A" min={21} capMin={22} />); expect(st()).toBe("Side A 21 min of 22 min, 1 min spare"); });
  it("Side over", () => { render(<CrateflipSideRow side="B" min={24} capMin={22} />); expect(st()).toBe("Side B 24 min of 22 min, 2 min over"); });
  it("Mailer", () => { render(<CrateflipMailerRow records={3} capacity={4} />); expect(st()).toBe("3 of 4 records in the mailer, 1 free"); });
  it("Mailer full", () => { render(<CrateflipMailerRow records={4} capacity={4} />); expect(st()).toBe("4 of 4 records in the mailer, full"); });
  it("Mailer over", () => { render(<CrateflipMailerRow records={5} capacity={4} />); expect(st()).toBe("5 records, 1 over the 4 record mailer"); });
  it("Press", () => { render(<CrateflipPressRow pressed={1977} reissued={2021} />); expect(st()).toBe("Pressed 1977, reissued 2021, 44 years apart"); });
  it("Press first", () => { render(<CrateflipPressRow pressed={1977} />); expect(st()).toBe("Pressed 1977, first pressing"); });
  it("Trade", () => { render(<CrateflipTradeRow price={24} credit={15} />); expect(st()).toBe("Price $24.00, trade credit $15.00, $9.00 to pay"); });
  it("Trade covers", () => { render(<CrateflipTradeRow price={24} credit={30} />); expect(st()).toBe("Price $24.00, trade credit $30.00, credit covers, $6.00 left"); });
  it("Hold", () => { render(<CrateflipHoldRow heldDays={5} limitDays={7} />); expect(st()).toBe("Held 5 of 7 days, 2 left"); });
  it("Hold over", () => { render(<CrateflipHoldRow heldDays={9} limitDays={7} />); expect(st()).toBe("Held 9 of 7 days, 2 past the hold"); });
  it("Bin", () => { render(<CrateflipBinRow bins={[{ id: "a", label: "Jazz", count: 120 }, { id: "b", label: "Rock", count: 340 }, { id: "c", label: "Soul", count: 100 }]} />); expect(st()).toBe("3 bins, 560 records, largest Rock 340"); });
  it("Price", () => { render(<CrateflipPriceRow price={24} low={18} high={30} />); expect(st()).toBe("$24.00, inside the $18.00 to $30.00 range"); });
  it("Price above", () => { render(<CrateflipPriceRow price={34} low={18} high={30} />); expect(st()).toBe("$34.00, $4.00 above the $18.00 to $30.00 range"); });
  it("Price below", () => { render(<CrateflipPriceRow price={15} low={18} high={30} />); expect(st()).toBe("$15.00, $3.00 below the $18.00 to $30.00 range"); });
  it("Want", () => { render(<CrateflipWantRow wants={[{ id: "a", title: "Blue Hours", inStock: true }, { id: "b", title: "Night Shift", inStock: false }, { id: "c", title: "Low Tide", inStock: true }, { id: "d", title: "Paper Moon", inStock: false }]} />); expect(st()).toBe("2 of 4 wanted titles in stock"); });
  it("Want all", () => { render(<CrateflipWantRow wants={[{ id: "a", title: "Blue Hours", inStock: true }]} />); expect(st()).toBe("All 1 wanted titles in stock"); });
  it("Spin", () => { render(<CrateflipSpinRow clean={8} total={10} />); expect(st()).toBe("Test play 8 of 10 tracks clean, 2 skipped"); });
  it("Spin clean", () => { render(<CrateflipSpinRow clean={10} total={10} />); expect(st()).toBe("Test play all 10 tracks clean"); });
  it("Copies", () => { render(<CrateflipCopiesRow total={5} reserved={2} />); expect(st()).toBe("5 copies, 2 reserved, 3 free"); });
  it("Copies none", () => { render(<CrateflipCopiesRow total={1} reserved={1} />); expect(st()).toBe("1 copy, 1 reserved, none free"); });
  it("Rpm prompt and pick", () => {
    const seen: number[] = [];
    render(<CrateflipRpmRow onSelectedChange={(n) => seen.push(n)} />);
    expect(st()).toBe("Pick a speed");
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(seen).toEqual([45]);
    expect(st()).toBe("45 rpm");
  });
  it("Rpm arrow keys", () => {
    render(<CrateflipRpmRow defaultSelected={33} />);
    fireEvent.keyDown(screen.getAllByRole("radio")[0], { key: "ArrowRight" });
    expect(st()).toBe("45 rpm");
  });
});
