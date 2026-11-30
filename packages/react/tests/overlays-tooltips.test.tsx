import { describe, expect, it, vi, afterEach } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { RichTooltipBar } from "../src/components/rich-tooltip-bar";
import { MapPreviewTooltip } from "../src/components/map-preview-tooltip";
import { ProfileHoverCard } from "../src/components/profile-hover-card";
import { GlassTooltip } from "../src/components/glass-tooltip";
import { HoverCardAvatar } from "../src/components/hover-card-avatar";

afterEach(() => vi.useRealTimers());

describe("RichTooltipBar", () => {
  it("shows a tooltip after the hover delay and reports selection", () => {
    vi.useFakeTimers();
    const onSelect = vi.fn();
    render(<RichTooltipBar items={[{ id: "edit", label: "Edit page", kbd: "E", icon: <i /> }]} onSelect={onSelect} />);
    const btn = screen.getByRole("button", { name: "Edit page" });
    fireEvent.focus(btn);
    expect(screen.queryByRole("tooltip")).toBeNull();
    act(() => { vi.advanceTimersByTime(260); });
    expect(screen.getByRole("tooltip")).toHaveTextContent("Edit page");
    expect(btn).toHaveAttribute("aria-describedby", screen.getByRole("tooltip").id);
    fireEvent.click(btn);
    expect(onSelect).toHaveBeenCalledWith("edit");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});

describe("MapPreviewTooltip", () => {
  it("renders the preview card when open", () => {
    render(<MapPreviewTooltip open title="Studio 4" detail="Fig Tree Lane"><a href="#x">the studio</a></MapPreviewTooltip>);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Studio 4");
  });
});

describe("ProfileHoverCard", () => {
  it("toggles follow inside the card", () => {
    const onFollowingChange = vi.fn();
    render(<ProfileHoverCard open name="Asha Rao" handle="@asha" onFollowingChange={onFollowingChange}><a href="#a">@asha</a></ProfileHoverCard>);
    fireEvent.click(screen.getByRole("button", { name: "Follow" }));
    expect(onFollowingChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Following" })).toHaveAttribute("aria-pressed", "true");
  });
});


describe("HoverCardAvatar", () => {
  it("shows the name card", () => {
    render(<HoverCardAvatar open name="Sam Cole" role="Photographer" />);
    expect(screen.getByRole("group", { name: "Sam Cole" })).toHaveTextContent("Photographer");
  });
});
