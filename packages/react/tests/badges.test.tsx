import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { OdometerBadge, BellCountBadge, LiquidFillBadge, HoloBadge, PeelCornerBadge, TearOffTicket, CountdownRingBadge, DeltaTrendBadge, StreakFlameBadge, VerifiedSealBadge } from "../src";

describe("OdometerBadge", () => {
  it("announces the clamped value and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<OdometerBadge ref={ref} value={12345} caption="Unread" className="zz" />);
    expect(screen.getByRole("status")).toHaveClass("zz");
    expect(screen.getByText("9999 Unread")).toBeInTheDocument();
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe("BellCountBadge", () => {
  it("shows count, caps at max, hides at zero", () => {
    const { rerender } = render(<BellCountBadge count={3} />);
    expect(screen.getByLabelText("3 notifications")).toHaveTextContent("3");
    rerender(<BellCountBadge count={150} max={99} />);
    expect(screen.getByLabelText("150 notifications")).toHaveTextContent("99+");
  });
  it("renders no badge at zero", () => {
    render(<BellCountBadge count={0} />);
    expect(screen.queryByRole("status")).toBeNull();
  });
});

describe("LiquidFillBadge", () => {
  it("is a keyboard slider", () => {
    const onValueChange = vi.fn();
    render(<LiquidFillBadge value={40} onValueChange={onValueChange} label="Storage" />);
    const s = screen.getByRole("slider", { name: "Storage" });
    expect(s).toHaveAttribute("aria-valuenow", "40");
    fireEvent.keyDown(s, { key: "ArrowUp" });
    expect(onValueChange).toHaveBeenLastCalledWith(48);
    fireEvent.keyDown(s, { key: "End" });
    expect(onValueChange).toHaveBeenLastCalledWith(100);
    fireEvent.keyDown(s, { key: "Home" });
    expect(onValueChange).toHaveBeenLastCalledWith(0);
  });
});

describe("HoloBadge", () => {
  it("renders children, forwards ref and onClick", () => {
    const ref = React.createRef<HTMLButtonElement>();
    const onClick = vi.fn();
    render(<HoloBadge ref={ref} onClick={onClick}>Founding</HoloBadge>);
    fireEvent.click(screen.getByRole("button", { name: /Founding/ }));
    expect(onClick).toHaveBeenCalled();
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});

describe("PeelCornerBadge", () => {
  it("toggles aria-pressed on click", () => {
    render(<PeelCornerBadge eyebrow="STUDIO" price="$24" period="/mo" reveal="-40%" />);
    const b = screen.getByRole("button");
    expect(b).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(b);
    expect(b).toHaveAttribute("aria-pressed", "true");
  });
});

describe("TearOffTicket", () => {
  it("is controlled and shows the redeemed state", () => {
    const onTornChange = vi.fn();
    const { rerender } = render(<TearOffTicket title="Show" stubNumber="1" torn={false} onTornChange={onTornChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Tear stub" }));
    expect(onTornChange).toHaveBeenCalledWith(true);
    rerender(<TearOffTicket title="Show" stubNumber="1" torn onTornChange={onTornChange} />);
    expect(screen.getByRole("status")).toHaveTextContent("Redeemed");
    expect(screen.getByRole("button", { name: "Reissue" })).toBeInTheDocument();
  });
});

describe("CountdownRingBadge", () => {
  it("formats mm:ss and flags urgency", () => {
    const { rerender } = render(<CountdownRingBadge total={90} remaining={75} />);
    expect(screen.getByRole("timer")).toHaveTextContent("01:15");
    expect(screen.getByRole("timer")).toHaveAttribute("data-urgent", "false");
    rerender(<CountdownRingBadge total={90} remaining={5} />);
    expect(screen.getByRole("timer")).toHaveAttribute("data-urgent", "true");
  });
});

describe("DeltaTrendBadge", () => {
  it("labels direction and amount", () => {
    const { rerender } = render(<DeltaTrendBadge value={12.4} />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "Up 12.4 percent");
    rerender(<DeltaTrendBadge value={-3.8} />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "Down 3.8 percent");
  });
});

describe("StreakFlameBadge", () => {
  it("shows the streak and caption", () => {
    render(<StreakFlameBadge count={6} caption="day streak" />);
    expect(screen.getByRole("status")).toHaveTextContent("6");
    expect(screen.getByText("day streak")).toBeInTheDocument();
  });
});

describe("VerifiedSealBadge", () => {
  it("is a labelled button and forwards onClick", () => {
    const onClick = vi.fn();
    render(<VerifiedSealBadge onClick={onClick} />);
    fireEvent.click(screen.getByRole("button", { name: /Verified/ }));
    expect(onClick).toHaveBeenCalled();
  });
});
