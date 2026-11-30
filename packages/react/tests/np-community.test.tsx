import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ImpactStatTile } from "../src/components/impact-stat-tile";
import { VolunteerShiftCard } from "../src/components/volunteer-shift-card";
import { PledgeFormStep } from "../src/components/pledge-form-step";
import { TributeDedicationField } from "../src/components/tribute-dedication-field";
import { FundraiserLeaderboard } from "../src/components/fundraiser-leaderboard";
import { CauseCategoryTile } from "../src/components/cause-category-tile";

describe("ImpactStatTile", () => {
  it("shows value and label", () => {
    render(<ImpactStatTile value="1,200" label="Meals served" description="This year" />);
    expect(screen.getByText("1,200")).toBeInTheDocument();
    expect(screen.getByText("Meals served")).toBeInTheDocument();
  });
});

describe("VolunteerShiftCard", () => {
  it("signs up and cancels", () => {
    const onSignedUpChange = vi.fn();
    render(<VolunteerShiftCard title="Food bank" when="Sat 9:00" spotsLeft={1} onSignedUpChange={onSignedUpChange} />);
    expect(screen.getByText("1 spot left")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Sign up" }));
    expect(onSignedUpChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: /Cancel/ })).toHaveAttribute("aria-pressed", "true");
  });
  it("blocks a full shift but lets a member leave", () => {
    const { rerender } = render(<VolunteerShiftCard title="Food bank" when="Sat" spotsLeft={0} />);
    expect(screen.getByText("Shift full")).toBeInTheDocument();
    expect(screen.getByRole("button")).toBeDisabled();
    rerender(<VolunteerShiftCard title="Food bank" when="Sat" spotsLeft={0} signedUp />);
    expect(screen.getByRole("button")).toBeEnabled();
  });
});

describe("PledgeFormStep", () => {
  it("shows errors after a failed try and submits valid data", () => {
    const onNext = vi.fn();
    render(<PledgeFormStep onNext={onNext} />);
    expect(screen.queryByText("Enter your name")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Enter your name")).toBeInTheDocument();
    expect(screen.getByText("Enter a valid email")).toBeInTheDocument();
    expect(onNext).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: "Asha" } });
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: "a@b.co" } });
    fireEvent.change(screen.getByLabelText(/Pledge amount/), { target: { value: "50" } });
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onNext).toHaveBeenCalledWith({ name: "Asha", email: "a@b.co", amount: "50" });
  });
});

describe("TributeDedicationField", () => {
  it("reveals fields when a dedication is chosen", () => {
    const onValueChange = vi.fn();
    render(<TributeDedicationField onValueChange={onValueChange} />);
    expect(screen.queryByLabelText("Name")).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "In memory of" }));
    expect(onValueChange).toHaveBeenCalledWith({ type: "memory", name: "", message: "" });
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Grandma" } });
    expect(onValueChange).toHaveBeenLastCalledWith({ type: "memory", name: "Grandma", message: "" });
  });
});

describe("FundraiserLeaderboard", () => {
  it("sorts, shares tied ranks and marks your team", () => {
    render(<FundraiserLeaderboard highlightId="b" teams={[{ id: "a", name: "Alpha", raised: 500 }, { id: "b", name: "Beta", raised: 900 }, { id: "c", name: "Gamma", raised: 500 }]} />);
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Beta (your team)");
    expect(items[1]).toHaveTextContent("2");
    expect(items[2]).toHaveTextContent("2");
  });
});

describe("CauseCategoryTile", () => {
  it("toggles", () => {
    const onSelectedChange = vi.fn();
    render(<CauseCategoryTile label="Education" count={12} onSelectedChange={onSelectedChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Education/ }));
    expect(onSelectedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: /Education/ })).toHaveAttribute("aria-pressed", "true");
  });
});
