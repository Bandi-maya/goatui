import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  BoardingGroupChip,
  MealPreferenceRow,
  SpecialAssistanceRow,
  LoungeAccessTile,
  PassengerDetailsRow,
  UpgradeBidRow,
  OverheadBinSpaceRow,
  SecurityWaitEstimateRow,
  BaggageClaimStatusRow,
  MinorTravelHandoffRow,
  DutyFreePickupRow,
  ArrivalSimCardRow,
} from "../src";

describe("airline check-in and boarding UI", () => {
  it("BoardingGroupChip arms the group call ping", () => {
    render(<BoardingGroupChip />);
    expect(screen.getByText(/groups a and b board first/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /ping me at my call/i }));
    expect(screen.getByText(/when group c is called/i)).toBeInTheDocument();
  });

  it("MealPreferenceRow is a radiogroup with a cutoff note", () => {
    const onChange = vi.fn();
    render(<MealPreferenceRow onChange={onChange} />);
    expect(screen.getByText(/standard: chicken or pasta/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Gluten-free" }));
    expect(onChange).toHaveBeenCalledWith("gluten-free");
    expect(screen.getByText(/gluten-free: sealed tray/i)).toBeInTheDocument();
  });

  it("SpecialAssistanceRow confirms the request", () => {
    render(<SpecialAssistanceRow />);
    fireEvent.click(screen.getByRole("button", { name: /request assistance/i }));
    expect(screen.getByText(/assistance desk expects you/i)).toBeInTheDocument();
  });

  it("LoungeAccessTile saves the pass offline", () => {
    render(<LoungeAccessTile />);
    expect(screen.getByText("Horizon Lounge, near gate 22")).toBeInTheDocument();
    expect(screen.getByText("You only")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /save for offline/i }));
    expect(screen.getByText(/works without signal/i)).toBeInTheDocument();
  });

  it("PassengerDetailsRow confirms the details", () => {
    render(<PassengerDetailsRow />);
    expect(screen.getByText("XK7P2Q")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /details are right/i }));
    expect(screen.getByText(/matches the travel document/i)).toBeInTheDocument();
  });

  it("UpgradeBidRow steps the bid and places it", () => {
    const onBid = vi.fn();
    render(<UpgradeBidRow onBid={onBid} />);
    expect(screen.getByText("Weak bid")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /raise bid/i }));
    fireEvent.click(screen.getByRole("button", { name: /place bid/i }));
    expect(onBid).toHaveBeenCalledWith(4500);
    expect(screen.getByText(/bid of rs 4,500 in/i)).toBeInTheDocument();
  });

  it("OverheadBinSpaceRow volunteers a gate-check", () => {
    render(<OverheadBinSpaceRow />);
    expect(screen.getByText("Room for your bag")).toBeInTheDocument();
    expect(screen.getByText(/group c boards third/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /volunteer to gate-check/i }));
    expect(screen.getByText(/rides free and comes out first/i)).toBeInTheDocument();
  });

  it("SecurityWaitEstimateRow adds fast track", () => {
    render(<SecurityWaitEstimateRow />);
    expect(screen.getByText("about 25 min")).toBeInTheDocument();
    expect(screen.getByText("Steady")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /add fast track/i }));
    expect(screen.getByText(/lane 1/i)).toBeInTheDocument();
  });

  it("BaggageClaimStatusRow arms the first-bag ping", () => {
    render(<BaggageClaimStatusRow />);
    expect(screen.getByText("Belt 4")).toBeInTheDocument();
    expect(screen.getByText("Unloading now")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /ping me at first bag/i }));
    expect(screen.getByText(/when the first bag drops/i)).toBeInTheDocument();
  });

  it("MinorTravelHandoffRow marks the current step", () => {
    render(<MinorTravelHandoffRow />);
    expect(screen.getByText("2/4")).toBeInTheDocument();
    expect(screen.getByText(/seated with the cabin crew/i)).toBeInTheDocument();
    expect(screen.getByText("(now)")).toBeInTheDocument();
  });

  it("DutyFreePickupRow marks the order collected", () => {
    render(<DutyFreePickupRow />);
    expect(screen.getByText("DF-88213")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /mark collected/i }));
    expect(screen.getByText(/enjoy the trip home/i)).toBeInTheDocument();
  });

  it("ArrivalSimCardRow activates on landing", () => {
    render(<ArrivalSimCardRow />);
    expect(screen.getByText("5 GB")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /activate on landing/i }));
    expect(screen.getByText(/data works from touchdown/i)).toBeInTheDocument();
  });
});
