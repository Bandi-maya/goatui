import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  LibraryCardBarcodeTile,
  BranchPickupLockerRow,
  NewArrivalsRow,
  HoldVacationPauseRow,
  MagazineIssueRow,
  BookDropReturnRow,
  DeviceLoanRow,
  DamagedBookReportRow,
  BookClubKitRow,
  MuseumPassLoanRow,
  WeekendBundleRow,
  LocalArchiveAccessRow,
} from "../src";

describe("public library digital lending UI", () => {
  it("LibraryCardBarcodeTile brightens for the scanner", () => {
    render(<LibraryCardBarcodeTile />);
    expect(screen.getByText("2144 0087 3315")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /barcode for card 2144/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /brighten to scan/i }));
    expect(screen.getByText(/under the self-checkout scanner/i)).toBeInTheDocument();
  });

  it("BranchPickupLockerRow collects from the locker", () => {
    render(<BranchPickupLockerRow />);
    expect(screen.getByText("Locker B4")).toBeInTheDocument();
    expect(screen.getByText("730 215")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /mark collected/i }));
    expect(screen.getByText(/collected from locker b4/i)).toBeInTheDocument();
  });

  it("NewArrivalsRow places holds", () => {
    const onHold = vi.fn();
    render(<NewArrivalsRow onHold={onHold} />);
    fireEvent.click(screen.getAllByRole("button", { name: /place hold/i })[0]);
    expect(onHold).toHaveBeenCalled();
    expect(screen.getByText(/1 hold placed/i)).toBeInTheDocument();
  });

  it("HoldVacationPauseRow freezes the holds", () => {
    const onChange = vi.fn();
    render(<HoldVacationPauseRow onChange={onChange} />);
    const sw = screen.getByRole("switch", { name: /pause holds for vacation/i });
    fireEvent.click(sw);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByText(/frozen until jan 2/i)).toBeInTheDocument();
  });

  it("MagazineIssueRow opens in the reader", () => {
    render(<MagazineIssueRow />);
    expect(screen.getByText(/never count against your loan limit/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /read now/i }));
    expect(screen.getByText(/back issues stay available/i)).toBeInTheDocument();
  });

  it("BookDropReturnRow counts returns down to clear", () => {
    render(<BookDropReturnRow />);
    expect(screen.getByText(/emptied daily at 8 am/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /mark one returned/i }));
    expect(screen.getByText("1 still on your card.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /mark one returned/i }));
    expect(screen.getByText("All back")).toBeInTheDocument();
  });

  it("DeviceLoanRow borrows a hotspot", () => {
    const onBorrow = vi.fn();
    render(<DeviceLoanRow onBorrow={onBorrow} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Borrow" })[0]);
    expect(onBorrow).toHaveBeenCalledWith("ereader");
    expect(screen.getByText(/yours until due dec 19/i)).toBeInTheDocument();
  });

  it("DamagedBookReportRow needs a damage type first", () => {
    render(<DamagedBookReportRow />);
    expect(screen.getByRole("button", { name: /report damage/i })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Water damage" }));
    fireEvent.click(screen.getByRole("button", { name: /report damage/i }));
    expect(screen.getByText(/no fine for honest reports/i)).toBeInTheDocument();
  });

  it("BookClubKitRow reserves the kit", () => {
    render(<BookClubKitRow />);
    expect(screen.getByText(/includes the discussion guide/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /reserve the kit/i }));
    expect(screen.getByText(/club's organiser/i)).toBeInTheDocument();
  });

  it("MuseumPassLoanRow claims the pass", () => {
    render(<MuseumPassLoanRow />);
    expect(screen.getByText(/admits 2 adults \+ 3 kids/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /claim the pass/i }));
    expect(screen.getByText(/print it at home/i)).toBeInTheDocument();
  });

  it("WeekendBundleRow checks out all three", () => {
    render(<WeekendBundleRow />);
    expect(screen.getByText(/quiet mysteries/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /grab the bundle/i }));
    expect(screen.getByText(/all 3 checked out together/i)).toBeInTheDocument();
  });

  it("LocalArchiveAccessRow signs you in", () => {
    render(<LocalArchiveAccessRow />);
    expect(screen.getByText("1892 to 1994")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /open the archive/i }));
    expect(screen.getByText(/search any name or street/i)).toBeInTheDocument();
  });
});
