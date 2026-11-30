import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { UnitSizeMonthlyPriceRow, FirstMonthOfferRow, MoveInDateRowHx as MoveInDateRow, UnitLocationFloorRow, PadlockKeyRow, VanHireAddonRow, InventoryPhotoListRow, MoveOutChecklistRowHx as MoveOutChecklistRow, UnitClimateControlRow, LoadingBayAccessRow, UnitWaitlistPositionRow, MoveOutDateConfirmRow } from "../src";

describe("UnitSizeMonthlyPriceRow", () => {
  it("shows size and monthly price", () => {
    render(<UnitSizeMonthlyPriceRow unitSize="5 sq m" monthlyPrice="$89" />);
    expect(screen.getByText("5 sq m")).toBeInTheDocument();
    expect(screen.getByText("$89 a month")).toBeInTheDocument();
  });
});
describe("FirstMonthOfferRow", () => {
  it("shows first month and then price", () => {
    render(<FirstMonthOfferRow firstMonthPrice="$1" thenPrice="$89" />);
    expect(screen.getByText("First month $1")).toBeInTheDocument();
    expect(screen.getByText("then $89 a month")).toBeInTheDocument();
  });
});
describe("MoveInDateRow", () => {
  it("says Confirmed or Not confirmed", () => {
    const { rerender } = render(<MoveInDateRow date="Sat, Mar 8" confirmed />);
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    rerender(<MoveInDateRow date="Sat, Mar 8" confirmed={false} />);
    expect(screen.getByText("Not confirmed")).toBeInTheDocument();
  });
});
describe("UnitLocationFloorRow", () => {
  it("says Lift access or Stairs only", () => {
    const { rerender } = render(<UnitLocationFloorRow unit="B12" location="Floor 2" hasLift />);
    expect(screen.getByText("Lift access")).toBeInTheDocument();
    rerender(<UnitLocationFloorRow unit="B12" location="Floor 2" />);
    expect(screen.getByText("Stairs only")).toBeInTheDocument();
  });
});
describe("PadlockKeyRow", () => {
  it("names each provision", () => {
    const { rerender } = render(<PadlockKeyRow provision="own" />);
    expect(screen.getByText("Bring your own")).toBeInTheDocument();
    rerender(<PadlockKeyRow provision="supplied" detail="2 keys" />);
    expect(screen.getByText("Supplied")).toBeInTheDocument();
    expect(screen.getByText("2 keys")).toBeInTheDocument();
    rerender(<PadlockKeyRow provision="forSale" />);
    expect(screen.getByText("On sale")).toBeInTheDocument();
  });
});
describe("VanHireAddonRow", () => {
  it("toggles with a button", () => {
    const f = vi.fn();
    render(<VanHireAddonRow van="Small van" price="$45" added={false} onAddedChange={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Add van" }));
    expect(f).toHaveBeenCalledWith(true);
  });
  it("shows Remove when added", () => {
    render(<VanHireAddonRow van="Small van" price="$45" added onAddedChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Remove" })).toHaveAttribute("aria-pressed", "true");
  });
});
describe("InventoryPhotoListRow", () => {
  it("lists items and totals photos", () => {
    render(<InventoryPhotoListRow items={[{ name: "Sofa", photos: 3 }, { name: "Bike", photos: 1 }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText(/4 photos/)).toBeInTheDocument();
    expect(screen.getByText("1 photo")).toBeInTheDocument();
  });
});
describe("MoveOutChecklistRow", () => {
  it("counts done steps and says Done or To do", () => {
    render(<MoveOutChecklistRow steps={[{ label: "Empty", done: true }, { label: "Keys", done: false }]} />);
    expect(screen.getByText(/1 of 2 done/)).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
    expect(screen.getByText("To do")).toBeInTheDocument();
  });
});
describe("UnitClimateControlRow", () => {
  it("names each climate", () => {
    const { rerender } = render(<UnitClimateControlRow climate="controlled" />);
    expect(screen.getByText("Climate controlled")).toBeInTheDocument();
    rerender(<UnitClimateControlRow climate="cooled" />);
    expect(screen.getByText("Cooled")).toBeInTheDocument();
    rerender(<UnitClimateControlRow climate="unheated" />);
    expect(screen.getByText("Unheated")).toBeInTheDocument();
  });
});
describe("LoadingBayAccessRow", () => {
  it("says Bay free or Bay busy", () => {
    const { rerender } = render(<LoadingBayAccessRow bay="Bay 2" free />);
    expect(screen.getByText("Bay free")).toBeInTheDocument();
    rerender(<LoadingBayAccessRow bay="Bay 2" free={false} />);
    expect(screen.getByText("Bay busy")).toBeInTheDocument();
  });
});
describe("UnitWaitlistPositionRow", () => {
  it("says Next in line or Position N", () => {
    const { rerender } = render(<UnitWaitlistPositionRow unitSize="10 sq m" position={1} />);
    expect(screen.getByText("Next in line")).toBeInTheDocument();
    rerender(<UnitWaitlistPositionRow unitSize="10 sq m" position={3} />);
    expect(screen.getByText("Position 3")).toBeInTheDocument();
  });
});
describe("MoveOutDateConfirmRow", () => {
  it("shows a button until confirmed", () => {
    const f = vi.fn();
    const { rerender } = render(<MoveOutDateConfirmRow date="Fri, Apr 4" confirmed={false} onConfirm={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Confirm date" }));
    expect(f).toHaveBeenCalled();
    rerender(<MoveOutDateConfirmRow date="Fri, Apr 4" confirmed />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
  });
});
