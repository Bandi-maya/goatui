import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { HatshopBlocksRow } from "../src/components/hatshop-blocks-row";
import { HatshopBrimsRow } from "../src/components/hatshop-brims-row";
import { HatshopFeltsRow } from "../src/components/hatshop-felts-row";
import { HatshopTrimsRow } from "../src/components/hatshop-trims-row";
import { HatshopCommissionsRow } from "../src/components/hatshop-commissions-row";
import { HatshopDepositRow } from "../src/components/hatshop-deposit-row";
import { HatshopHireRow } from "../src/components/hatshop-hire-row";
import { HatshopHeadsRow } from "../src/components/hatshop-heads-row";
import { HatshopLeadRow } from "../src/components/hatshop-lead-row";
import { HatshopRangesRow } from "../src/components/hatshop-ranges-row";
import { HatshopRepairsRow } from "../src/components/hatshop-repairs-row";
import { HatshopReturnsRow } from "../src/components/hatshop-returns-row";

const st = () => screen.getByRole("status").textContent;
const c = (l: string, n: number) => ({ id: l, label: l, count: n });

describe("Hatshop family", () => {
  it("blocks", () => { render(<HatshopBlocksRow inUse={6} total={12} />); expect(st()).toBe("Blocks 6 of 12 in use, 6 free"); });
  it("brims", () => { render(<HatshopBrimsRow widths={[5,6,8,9].map((cm) => ({ id: String(cm), cm }))} />); expect(st()).toBe("Brims 4 widths, 5 to 9 cm"); });
  it("brims none", () => { render(<HatshopBrimsRow widths={[]} />); expect(st()).toBe("Brims none offered"); });
  it("felts", () => { render(<HatshopFeltsRow felts={[{ id: "a", label: "Wool", metres: 6.5 }, { id: "b", label: "Fur", metres: 4 }, { id: "c", label: "Velour", metres: 2 }]} />); expect(st()).toBe("Felts 3 types, 12.5 m in all"); });
  it("trims", () => { render(<HatshopTrimsRow trims={[c("Feathers", 12), c("Flowers", 9), c("Pins", 6)]} />); expect(st()).toBe("Trims 3 kinds, 27 in all"); });
  it("commissions", () => { render(<HatshopCommissionsRow orders={[{ id: "a", label: "A", state: "blocking" }, { id: "b", label: "B", state: "blocking" }, { id: "c", label: "C", state: "trimming" }, { id: "d", label: "D", state: "trimming" }, { id: "e", label: "E", state: "ready" }]} />); expect(st()).toBe("Commissions 5, 2 blocking, 2 trimming, 1 ready"); });
  it("deposit", () => { render(<HatshopDepositRow paid={40} price={120} />); expect(st()).toBe("Deposit $40.00 of $120.00 paid, $80.00 to pay"); });
  it("deposit paid", () => { render(<HatshopDepositRow paid={120} price={120} />); expect(st()).toBe("Deposit paid in full"); });
  it("hire", () => { render(<HatshopHireRow out={6} back={2} />); expect(st()).toBe("Hire 6 out, 2 back"); });
  it("heads", () => { render(<HatshopHeadsRow dressed={7} heads={10} />); expect(st()).toBe("Heads 7 of 10 dressed"); });
  it("heads all", () => { render(<HatshopHeadsRow dressed={10} heads={10} />); expect(st()).toBe("Heads all 10 dressed"); });
  it("lead", () => { render(<HatshopLeadRow done={2} weeks={6} />); expect(st()).toBe("Lead 2 of 6 weeks done"); });
  it("lead all", () => { render(<HatshopLeadRow done={6} weeks={6} />); expect(st()).toBe("Lead all 6 weeks done"); });
  it("ranges", () => { render(<HatshopRangesRow ranges={[c("Spring", 12), c("Summer", 9)]} />); expect(st()).toBe("Ranges Spring 12, Summer 9, 21 hats"); });
  it("repairs", () => { render(<HatshopRepairsRow repairs={[c("Reshape", 2), c("Reline", 1), c("Retrim", 1)]} />); expect(st()).toBe("Repairs 4 hats, Reshape 2, Reline 1, Retrim 1"); });
  it("returns", () => { render(<HatshopReturnsRow reasons={[c("Size", 2), c("Mind", 2), c("Fault", 1)]} />); expect(st()).toBe("Returns 5, Size 2, Mind 2, Fault 1"); });
  it("merges className last and forwards ref", () => { const r = React.createRef<HTMLDivElement>(); const { container } = render(<HatshopHireRow ref={r} out={1} back={2} className="mt-9" />); expect(r.current).toBe(container.firstChild); expect((container.firstChild as HTMLElement).className.split(" ").pop()).toBe("mt-9"); });
});
