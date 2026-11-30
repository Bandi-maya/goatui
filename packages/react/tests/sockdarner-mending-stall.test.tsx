import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SockdarnerDarningMushroomChosenRow } from "../src/components/sockdarner-darning-mushroom-chosen-row";
import { SockdarnerWoolSkeinPickedRow } from "../src/components/sockdarner-wool-skein-picked-row";
import { SockdarnerHolesCountedRow } from "../src/components/sockdarner-holes-counted-row";
import { SockdarnerWarpThreadsLaidRow } from "../src/components/sockdarner-warp-threads-laid-row";
import { SockdarnerDarnWovenRow } from "../src/components/sockdarner-darn-woven-row";
import { SockdarnerElbowPatchIronedRow } from "../src/components/sockdarner-elbow-patch-ironed-row";
import { SockdarnerSockPairsMatchedRow } from "../src/components/sockdarner-sock-pairs-matched-row";
import { SockdarnerNeedleCaseCountedRow } from "../src/components/sockdarner-needle-case-counted-row";
import { SockdarnerThimblesSetRow } from "../src/components/sockdarner-thimbles-set-row";
import { SockdarnerSteamIronWarmedRow } from "../src/components/sockdarner-steam-iron-warmed-row";
import { SockdarnerPairTagTiedRow } from "../src/components/sockdarner-pair-tag-tied-row";
import { SockdarnerRepairBasketSortedRow } from "../src/components/sockdarner-repair-basket-sorted-row";

describe("windscreen repair workshop desk", () => {
  it("SockdarnerDarningMushroomChosenRow", () => {
    const { rerender } = render(<SockdarnerDarningMushroomChosenRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<SockdarnerDarningMushroomChosenRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("SockdarnerWoolSkeinPickedRow", () => {
    const { rerender } = render(<SockdarnerWoolSkeinPickedRow />);
    expect(screen.getByText("Not picked")).toBeTruthy();
    rerender(<SockdarnerWoolSkeinPickedRow picked />);
    expect(screen.getByText("Picked")).toBeTruthy();
  });
  it("SockdarnerHolesCountedRow", () => {
    const { rerender } = render(<SockdarnerHolesCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<SockdarnerHolesCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("SockdarnerWarpThreadsLaidRow", () => {
    const { rerender } = render(<SockdarnerWarpThreadsLaidRow />);
    expect(screen.getByText("Not laid")).toBeTruthy();
    rerender(<SockdarnerWarpThreadsLaidRow laid />);
    expect(screen.getByText("Laid")).toBeTruthy();
  });
  it("SockdarnerDarnWovenRow", () => {
    const { rerender } = render(<SockdarnerDarnWovenRow />);
    expect(screen.getByText("Not woven")).toBeTruthy();
    rerender(<SockdarnerDarnWovenRow woven />);
    expect(screen.getByText("Woven")).toBeTruthy();
  });
  it("SockdarnerElbowPatchIronedRow", () => {
    const { rerender } = render(<SockdarnerElbowPatchIronedRow />);
    expect(screen.getByText("Not ironed")).toBeTruthy();
    rerender(<SockdarnerElbowPatchIronedRow ironed />);
    expect(screen.getByText("Ironed")).toBeTruthy();
  });
  it("SockdarnerSockPairsMatchedRow", () => {
    const { rerender } = render(<SockdarnerSockPairsMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<SockdarnerSockPairsMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("SockdarnerNeedleCaseCountedRow", () => {
    const { rerender } = render(<SockdarnerNeedleCaseCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<SockdarnerNeedleCaseCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("SockdarnerThimblesSetRow", () => {
    const { rerender } = render(<SockdarnerThimblesSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<SockdarnerThimblesSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("SockdarnerSteamIronWarmedRow", () => {
    const { rerender } = render(<SockdarnerSteamIronWarmedRow />);
    expect(screen.getByText("Not warmed")).toBeTruthy();
    rerender(<SockdarnerSteamIronWarmedRow warmed />);
    expect(screen.getByText("Warmed")).toBeTruthy();
  });
  it("SockdarnerPairTagTiedRow", () => {
    const { rerender } = render(<SockdarnerPairTagTiedRow />);
    expect(screen.getByText("Not tied")).toBeTruthy();
    rerender(<SockdarnerPairTagTiedRow tied />);
    expect(screen.getByText("Tied")).toBeTruthy();
  });
  it("SockdarnerRepairBasketSortedRow", () => {
    const { rerender } = render(<SockdarnerRepairBasketSortedRow />);
    expect(screen.getByText("Not sorted")).toBeTruthy();
    rerender(<SockdarnerRepairBasketSortedRow sorted />);
    expect(screen.getByText("Sorted")).toBeTruthy();
  });
});
