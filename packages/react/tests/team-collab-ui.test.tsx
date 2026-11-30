import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  LiveCursorBadge,
  PresenceRosterList,
  ShareAccessDialog,
  AccessRequestCard,
  VersionHistoryList,
  ApprovalRequestCard,
  ReviewStatusBadge,
  WatchersCard,
  EditingLockBanner,
  GuestAccessCard,
  StandupStatusCard,
  OnCallRosterCard,
} from "../src";

describe("LiveCursorBadge", () => {
  it("renders each collaborator name flag on the canvas", () => {
    render(<LiveCursorBadge />);
    expect(screen.getByRole("img", { name: "Shared canvas preview" })).toBeTruthy();
    expect(screen.getByText("Asha")).toBeTruthy();
    expect(screen.getByText("Dev")).toBeTruthy();
    expect(screen.getByText("3 here now")).toBeTruthy();
  });
});

describe("PresenceRosterList", () => {
  it("shows online count and per-person state", () => {
    render(<PresenceRosterList />);
    expect(screen.getByText("2 online")).toBeTruthy();
    expect(screen.getByText("Editing Pricing page")).toBeTruthy();
    expect(screen.getByText("away")).toBeTruthy();
  });
});

describe("ShareAccessDialog", () => {
  it("locks the owner row, changes levels and copies the link", () => {
    const onLevelChange = vi.fn();
    const onCopyLink = vi.fn();
    render(<ShareAccessDialog onLevelChange={onLevelChange} onCopyLink={onCopyLink} />);
    expect(screen.getByRole("dialog", { name: "Share Q4 launch deck" })).toBeTruthy();
    expect((screen.getByLabelText("Access level for Bandi Maya") as HTMLSelectElement).disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Access level for Dev Patel"), { target: { value: "Editor" } });
    expect(onLevelChange).toHaveBeenCalledWith("s-3", "Editor");
    fireEvent.click(screen.getByRole("button", { name: "Copy link" }));
    expect(onCopyLink).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Copied")).toBeTruthy();
  });
});

describe("AccessRequestCard", () => {
  it("grants with the picked level and shows the result", () => {
    const onGrant = vi.fn();
    render(<AccessRequestCard onGrant={onGrant} />);
    fireEvent.change(screen.getByLabelText("Access level to grant"), { target: { value: "Commenter" } });
    fireEvent.click(screen.getByRole("button", { name: "Grant access" }));
    expect(onGrant).toHaveBeenCalledWith("r-1", "Commenter");
    expect(screen.getByText("Access granted")).toBeTruthy();
    expect(screen.getByText(/can now open Q4 launch deck as Commenter/)).toBeTruthy();
  });

  it("declines without a level", () => {
    const onDecline = vi.fn();
    render(<AccessRequestCard onDecline={onDecline} />);
    fireEvent.click(screen.getByRole("button", { name: "Decline" }));
    expect(onDecline).toHaveBeenCalledWith("r-1");
    expect(screen.getByText("Request declined")).toBeTruthy();
  });
});

describe("VersionHistoryList", () => {
  it("marks current and fires restore and preview for older versions", () => {
    const onRestore = vi.fn();
    const onPreview = vi.fn();
    render(<VersionHistoryList onRestore={onRestore} onPreview={onPreview} />);
    expect(screen.getByText("Current")).toBeTruthy();
    const restores = screen.getAllByRole("button", { name: /Restore/ });
    expect(restores.length).toBe(3);
    fireEvent.click(restores[0]);
    expect(onRestore).toHaveBeenCalledWith("v-8");
    fireEvent.click(screen.getAllByRole("button", { name: "Preview" })[1]);
    expect(onPreview).toHaveBeenCalledWith("v-7");
  });
});

describe("ApprovalRequestCard", () => {
  it("approves with the comment and notifies", () => {
    const onApprove = vi.fn();
    render(<ApprovalRequestCard onApprove={onApprove} />);
    fireEvent.change(screen.getByLabelText("Approval comment"), { target: { value: "Ship it" } });
    fireEvent.click(screen.getByRole("button", { name: /Approve/ }));
    expect(onApprove).toHaveBeenCalledWith("ap-1", "Ship it");
    expect(screen.getByText("Approved")).toBeTruthy();
  });

  it("requests changes with the comment", () => {
    const onReject = vi.fn();
    render(<ApprovalRequestCard onReject={onReject} />);
    fireEvent.click(screen.getByRole("button", { name: /Request changes/ }));
    expect(onReject).toHaveBeenCalledWith("ap-1", "");
    expect(screen.getByText("Changes requested")).toBeTruthy();
  });
});

describe("ReviewStatusBadge", () => {
  it("opens the status menu and reports the pick", () => {
    const onStatusChange = vi.fn();
    render(<ReviewStatusBadge onStatusChange={onStatusChange} />);
    expect(screen.getByText("In review")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Change review status"));
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Approved" }));
    expect(onStatusChange).toHaveBeenCalledWith("approved");
  });
});

describe("WatchersCard", () => {
  it("toggles watching and reports the new state", () => {
    const onToggleWatch = vi.fn();
    render(<WatchersCard onToggleWatch={onToggleWatch} />);
    const toggle = screen.getByRole("switch", { name: "Watch this document" });
    expect(toggle.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(toggle);
    expect(onToggleWatch).toHaveBeenCalledWith(false);
    expect(screen.getByText(/not watching/)).toBeTruthy();
    expect(screen.getByText("3 watching")).toBeTruthy();
  });
});

describe("EditingLockBanner", () => {
  it("fires take-over and dismisses", () => {
    const onTakeOver = vi.fn();
    const onDismiss = vi.fn();
    render(<EditingLockBanner onTakeOver={onTakeOver} onDismiss={onDismiss} />);
    expect(screen.getByRole("status").textContent).toMatch(/Asha Rao is editing Pricing table/);
    fireEvent.click(screen.getByRole("button", { name: "Take over" }));
    expect(onTakeOver).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByLabelText("Dismiss editing notice"));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("status")).toBeNull();
  });
});

describe("GuestAccessCard", () => {
  it("shows expired state and fires extend and revoke", () => {
    const onExtend = vi.fn();
    const onRevoke = vi.fn();
    render(<GuestAccessCard onExtend={onExtend} onRevoke={onRevoke} />);
    expect(screen.getByText("Expired")).toBeTruthy();
    expect(screen.getByText("2 active")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("button", { name: "Extend" })[0]);
    expect(onExtend).toHaveBeenCalledWith("g-1");
    fireEvent.click(screen.getByLabelText("Revoke access for Sara Iyer"));
    expect(onRevoke).toHaveBeenCalledWith("g-3");
  });
});

describe("StandupStatusCard", () => {
  it("shows progress and nudges only pending members", () => {
    const onNudge = vi.fn();
    render(<StandupStatusCard onNudge={onNudge} />);
    expect(screen.getByText("2/4 in")).toBeTruthy();
    const nudges = screen.getAllByRole("button", { name: "Nudge" });
    expect(nudges.length).toBe(2);
    fireEvent.click(nudges[0]);
    expect(onNudge).toHaveBeenCalledWith("st-3");
  });
});

describe("OnCallRosterCard", () => {
  it("marks current and next shifts and the handover", () => {
    render(<OnCallRosterCard />);
    expect(screen.getByText("On call now")).toBeTruthy();
    expect(screen.getByText("Up next")).toBeTruthy();
    expect(screen.getByText("Wed 9:00 AM IST")).toBeTruthy();
  });
});
