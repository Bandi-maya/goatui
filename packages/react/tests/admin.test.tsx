import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AuditLogRow } from "../src/components/audit-log-row";
import { PermissionCell } from "../src/components/permission-cell";
import { BanConfirmCard } from "../src/components/ban-confirm-card";
import { ReportQueueRow } from "../src/components/report-queue-row";
import { ContentReviewCard } from "../src/components/content-review-card";
import { FlagRolloutRow } from "../src/components/flag-rollout-row";
import { HealthTile } from "../src/components/health-tile";
import { InviteCodeRow } from "../src/components/invite-code-row";
import { ImportResultRow } from "../src/components/import-result-row";
import { ImpersonationBanner } from "../src/components/impersonation-banner";
import { TenantUsageRow } from "../src/components/tenant-usage-row";
import { AnnouncementComposerStrip } from "../src/components/announcement-composer-strip";

describe("admin family", () => {
  it("AuditLogRow folds out the diff", () => {
    render(<AuditLogRow actor="Maya" action="changed the role of" target="dev@x.io" time="14:02" origin="10.0.0.4" changes={[{ field: "Role", before: "Viewer", after: "Editor" }]} />);
    const b = screen.getByRole("button");
    expect(b.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(b);
    expect(b.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Viewer")).toBeTruthy();
    expect(screen.getByText("Editor")).toBeTruthy();
  });
  it("PermissionCell cycles states", () => {
    const fn = vi.fn();
    render(<PermissionCell role="Editor" permission="Delete" onValueChange={fn} />);
    const b = screen.getByRole("button");
    expect(b.getAttribute("aria-label")).toBe("Editor, Delete: Inherited (denied)");
    fireEvent.click(b);
    expect(fn).toHaveBeenLastCalledWith("allow");
    fireEvent.click(b);
    expect(fn).toHaveBeenLastCalledWith("deny");
    fireEvent.click(b);
    expect(fn).toHaveBeenLastCalledWith("inherit");
  });
  it("BanConfirmCard needs the username typed", () => {
    const fn = vi.fn();
    render(<BanConfirmCard username="spammer42" reasons={["Spam", "Abuse"]} onConfirm={fn} />);
    const go = screen.getByRole("button", { name: "Ban user" }) as HTMLButtonElement;
    expect(go.disabled).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: "Permanent" }));
    expect(screen.getByText(/does not expire/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Type spammer42 to confirm"), { target: { value: "spammer42" } });
    expect(go.disabled).toBe(false);
    fireEvent.click(go);
    expect(fn).toHaveBeenCalledWith({ reason: "Spam", days: null });
  });
  it("ReportQueueRow shows severity in words and acts", () => {
    const open = vi.fn(), dismiss = vi.fn();
    render(<ReportQueueRow title="Comment on post 12" kind="Comment" severity="critical" reports={3} age="12 min" onOpen={open} onDismiss={dismiss} />);
    expect(screen.getByText("critical")).toBeTruthy();
    expect(screen.getByText(/3 reports, 12 min old, unassigned/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Comment on post 12" }));
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(open).toHaveBeenCalled(); expect(dismiss).toHaveBeenCalled();
  });
  it("ContentReviewCard records a decision", () => {
    const fn = vi.fn();
    render(<ContentReviewCard content="You are all fools" author="user9" rule="Harassment" ruleText="No attacks on people." onDecide={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "remove" }));
    expect(fn).toHaveBeenCalledWith("remove");
    expect(screen.getByRole("status").textContent).toBe("Content removed");
  });
  it("FlagRolloutRow disables the slider when off", () => {
    const fn = vi.fn();
    render(<FlagRolloutRow flagKey="checkout.new" defaultRollout={25} onRolloutChange={fn} />);
    const slider = screen.getByLabelText("Rollout percent for checkout.new") as HTMLInputElement;
    expect(slider.disabled).toBe(true);
    expect(screen.getByText("Off")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(slider.disabled).toBe(false);
    fireEvent.change(slider, { target: { value: "50" } });
    expect(fn).toHaveBeenCalledWith(50);
    expect(screen.getByText("50% of users")).toBeTruthy();
  });
  it("HealthTile states the state in words", () => {
    render(<HealthTile name="API" state="degraded" metric="480 ms" metricLabel="p95 latency" history={[1, 2, 3]} />);
    expect(screen.getByRole("group", { name: "API: Degraded" })).toBeTruthy();
    expect(screen.getByText("480 ms")).toBeTruthy();
  });
  it("InviteCodeRow shows usage and revokes", () => {
    const fn = vi.fn();
    render(<InviteCodeRow code="JOIN-7Q" used={3} max={5} role="Editor" onRevoke={fn} />);
    expect(screen.getByText(/3 of 5 used/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Revoke" }));
    expect(fn).toHaveBeenCalledWith("JOIN-7Q");
  });
  it("ImportResultRow folds errors", () => {
    render(<ImportResultRow fileName="users.csv" created={40} updated={5} failed={2} errors={[{ line: 7, message: "Invalid email" }]} />);
    expect(screen.getByText(/47 rows|^47/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show errors" }));
    expect(screen.getByText("Invalid email")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hide errors" })).toBeTruthy();
  });
  it("ImpersonationBanner names both people and ends", () => {
    const fn = vi.fn();
    render(<ImpersonationBanner userName="Dev Rao" admin="Maya" secondsLeft={125} onEnd={fn} />);
    expect(screen.getByRole("alert").textContent).toContain("Viewing as Dev Rao");
    expect(screen.getByText("Ends in 2:05")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "End session" }));
    expect(fn).toHaveBeenCalled();
  });
  it("TenantUsageRow flags over quota", () => {
    render(<TenantUsageRow tenant="Acme" calls={1200000} quota={1000000} throttled={340} />);
    expect(screen.getByText(/Over quota/)).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
    expect(screen.getByText("340")).toBeTruthy();
  });
  it("AnnouncementComposerStrip previews and sends", () => {
    const fn = vi.fn();
    render(<AnnouncementComposerStrip audiences={["All users", "Admins"]} onSend={fn} />);
    const send = screen.getByRole("button", { name: "Send" }) as HTMLButtonElement;
    expect(send.disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Maintenance" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Tonight at 11." } });
    fireEvent.click(screen.getByRole("radio", { name: "warning" }));
    expect(screen.getByText(/Maintenance. Tonight at 11./)).toBeTruthy();
    fireEvent.click(send);
    expect(fn).toHaveBeenCalledWith({ title: "Maintenance", message: "Tonight at 11.", audience: "All users", level: "warning" });
    expect(screen.getByRole("status").textContent).toBe("Sent to All users");
  });
});
