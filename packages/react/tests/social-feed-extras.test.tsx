import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  TrendingTopicRow,
  HashtagChipRow,
  AudiencePickerRow,
  FollowRequestCard,
  BioLinkCard,
  InterestPickerGrid,
  ContentWarningCover,
  WhyThisPostRow,
  MilestoneCelebrationCard,
  VerificationRequestCard,
  CommunityRulesCard,
  BlockedAccountsRow,
} from "../src";

describe("TrendingTopicRow", () => {
  it("shows rank deltas with direction and fires onSelect", () => {
    const onSelect = vi.fn();
    render(<TrendingTopicRow onSelect={onSelect} />);
    expect(screen.getByLabelText("Up 3")).toBeTruthy();
    expect(screen.getByLabelText("Down 2")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /ISRO Gaganyaan/i }));
    expect(onSelect).toHaveBeenCalledWith("tt-2");
  });
});

describe("HashtagChipRow", () => {
  it("toggles chips and reports the selection", () => {
    const onChange = vi.fn();
    render(<HashtagChipRow onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /#reactjs/i }));
    expect(onChange).toHaveBeenCalledWith(["ht-3"]);
  });
});

describe("AudiencePickerRow", () => {
  it("switches the visible audience", () => {
    const onChange = vi.fn();
    render(<AudiencePickerRow onChange={onChange} />);
    fireEvent.click(screen.getByLabelText("Close friends"));
    expect(onChange).toHaveBeenCalledWith("au-3");
    expect(screen.getByText(/Visible to/)).toBeTruthy();
    expect(screen.getByText("Close friends", { selector: "span.font-medium" })).toBeTruthy();
  });
});

describe("FollowRequestCard", () => {
  it("resolves a request with approve and shows the state", () => {
    const onResolve = vi.fn();
    render(<FollowRequestCard onResolve={onResolve} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Approve" })[0]);
    expect(onResolve).toHaveBeenCalledWith("fr-1", true);
    expect(screen.getByText("Approved")).toBeTruthy();
  });
});

describe("BioLinkCard", () => {
  it("fires onSelect with the tapped link", () => {
    const onSelect = vi.fn();
    render(<BioLinkCard onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: /goat ui on github/i }));
    expect(onSelect).toHaveBeenCalledWith("bl-2");
  });
});

describe("InterestPickerGrid", () => {
  it("counts selected interests", () => {
    render(<InterestPickerGrid />);
    fireEvent.click(screen.getByRole("button", { name: /design/i }));
    fireEvent.click(screen.getByRole("button", { name: /cricket/i }));
    expect(screen.getByText("2 selected")).toBeTruthy();
  });
});

describe("ContentWarningCover", () => {
  it("reveals and hides the covered content", () => {
    const onReveal = vi.fn();
    render(<ContentWarningCover onReveal={onReveal} />);
    fireEvent.click(screen.getByRole("button", { name: /sensitive content/i }));
    expect(onReveal).toHaveBeenCalledWith(true);
    expect(screen.getByText(/street photograph/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /hide/i }));
    expect(onReveal).toHaveBeenCalledWith(false);
  });
});

describe("WhyThisPostRow", () => {
  it("fires the feedback action", () => {
    const onAction = vi.fn();
    render(<WhyThisPostRow onAction={onAction} />);
    fireEvent.click(screen.getByRole("button", { name: /less like this/i }));
    expect(onAction).toHaveBeenCalledWith("wa-2");
  });
});

describe("MilestoneCelebrationCard", () => {
  it("dismisses itself", () => {
    render(<MilestoneCelebrationCard />);
    fireEvent.click(screen.getByRole("button", { name: /not now/i }));
    expect(screen.queryByText(/passed 10,000 likes/i)).toBeNull();
  });
});

describe("VerificationRequestCard", () => {
  it("stays ineligible until every requirement is met", () => {
    render(<VerificationRequestCard />);
    const btn = screen.getByRole("button", { name: /not eligible yet/i });
    expect((btn as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("3/4 met")).toBeTruthy();
  });
});

describe("CommunityRulesCard", () => {
  it("expands and collapses rules", () => {
    render(<CommunityRulesCard />);
    const btn = screen.getByRole("button", { name: /no self-promotion/i });
    expect(btn.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(btn);
    expect(btn.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText(/weekly showcase thread/i)).toBeTruthy();
  });
});

describe("BlockedAccountsRow", () => {
  it("unblocks an account and shows the empty state", () => {
    const onUnblock = vi.fn();
    render(<BlockedAccountsRow onUnblock={onUnblock} />);
    fireEvent.click(screen.getByRole("button", { name: "Unblock" }));
    expect(onUnblock).toHaveBeenCalledWith("ba-1");
    fireEvent.click(screen.getByRole("button", { name: "Unmute" }));
    expect(screen.getByText(/nothing here/i)).toBeTruthy();
  });
});
