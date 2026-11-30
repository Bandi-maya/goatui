import * as React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BulkActionBarCatalog as BulkActionBar, ColumnVisibilityMenuCatalog as ColumnVisibilityMenu,
  RolesPermissionsPanel,
  AuditLogViewer,
  UserInviteList,
  ApiUsageTable,
  WebhookDeliveryList,
  DomainVerifyList,
  FeatureFlagList,
  DeploymentList,
  ModerationQueue,
  IpAllowlistPanel,
  DeviceSessionList,
  DataExportPanel,
  BackupRestoreList,
} from "../src";

afterEach(cleanup);

describe("BulkActionBar", () => {
  it("fires the action id and clears", () => {
    const onAction = vi.fn();
    const onClear = vi.fn();
    render(<BulkActionBar count={3} onAction={onAction} onClear={onClear} />);
    expect(screen.getByText("3")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Archive" }));
    expect(onAction).toHaveBeenCalledWith("archive");
    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(onClear).toHaveBeenCalled();
  });
});

describe("ColumnVisibilityMenu", () => {
  it("toggles a column and resets with show all", () => {
    const onChange = vi.fn();
    render(<ColumnVisibilityMenu onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Columns/ }));
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Email" }));
    expect(onChange).toHaveBeenCalledWith(expect.arrayContaining(["plan", "email"]));
    fireEvent.click(screen.getByRole("button", { name: "Show all columns" }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });
});

describe("RolesPermissionsPanel", () => {
  it("switches role tabs and toggles a permission", () => {
    const onChange = vi.fn();
    render(<RolesPermissionsPanel onChange={onChange} />);
    fireEvent.click(screen.getByRole("tab", { name: /Viewer/ }));
    fireEvent.click(screen.getByRole("switch", { name: "Publish content for viewer" }));
    expect(onChange).toHaveBeenCalledWith("viewer", ["content.publish"]);
  });
});

describe("AuditLogViewer", () => {
  it("expands a row detail and filters by action", () => {
    render(<AuditLogViewer />);
    expect(screen.queryByText(/Revoked key/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Old API key/ }));
    expect(screen.getByText(/Revoked key/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "deleted" }));
    expect(screen.queryByText(/Project Atlas/)).toBeNull();
    expect(screen.getByText(/Old API key/)).toBeTruthy();
  });
});

describe("UserInviteList", () => {
  it("resends and revokes invites", () => {
    const onResend = vi.fn();
    const onChange = vi.fn();
    render(<UserInviteList onResend={onResend} onChange={onChange} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Resend" })[0]);
    expect(onResend).toHaveBeenCalledWith("i1");
    fireEvent.click(screen.getByRole("button", { name: "Revoke invite for ravi@northwind.co" }));
    expect(screen.queryByText("ravi@northwind.co")).toBeNull();
    expect(onChange).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ id: "i2" })]));
  });
});

describe("ApiUsageTable", () => {
  it("sorts by error rate", () => {
    const onChange = vi.fn();
    render(<ApiUsageTable onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "errors" }));
    expect(onChange).toHaveBeenCalledWith("errors");
    expect(screen.getByText("/v1/sessions")).toBeTruthy();
    const rows = screen.getAllByRole("listitem");
    expect(rows[0].textContent).toContain("/v1/sessions");
  });
});

describe("WebhookDeliveryList", () => {
  it("retries failed deliveries only", () => {
    const onRetry = vi.fn();
    render(<WebhookDeliveryList onRetry={onRetry} />);
    const retries = screen.getAllByRole("button", { name: /Retry/ });
    expect(retries).toHaveLength(2);
    fireEvent.click(retries[0]);
    expect(onRetry).toHaveBeenCalledWith("d2");
  });
});

describe("DomainVerifyList", () => {
  it("verifies a pending domain", () => {
    const onChange = vi.fn();
    render(<DomainVerifyList onChange={onChange} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Verify" })[0]);
    expect(onChange).toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ id: "d2", status: "verified" })])
    );
  });
});

describe("FeatureFlagList", () => {
  it("toggles a flag", () => {
    const onChange = vi.fn();
    render(<FeatureFlagList onChange={onChange} />);
    fireEvent.click(screen.getByRole("switch", { name: "Toggle Dark sidebar" }));
    expect(onChange).toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ id: "f3", enabled: true })])
    );
  });
});

describe("DeploymentList", () => {
  it("rolls back a successful production deploy", () => {
    const onRollback = vi.fn();
    render(<DeploymentList onRollback={onRollback} />);
    const buttons = screen.getAllByRole("button", { name: /Rollback/ });
    expect(buttons).toHaveLength(1);
    fireEvent.click(buttons[0]);
    expect(onRollback).toHaveBeenCalledWith("dep1");
  });
});

describe("ModerationQueue", () => {
  it("settles an item and updates the count", () => {
    const onChange = vi.fn();
    render(<ModerationQueue onChange={onChange} />);
    expect(screen.getByText("3 to review")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("button", { name: /Approve/ })[0]);
    expect(screen.getByText("2 to review")).toBeTruthy();
    expect(onChange).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ id: "m2" })]));
  });
});

describe("IpAllowlistPanel", () => {
  it("rejects bad input and adds a valid CIDR", () => {
    const onChange = vi.fn();
    render(<IpAllowlistPanel onChange={onChange} />);
    const input = screen.getByLabelText("CIDR range");
    fireEvent.change(input, { target: { value: "not-an-ip" } });
    fireEvent.click(screen.getByRole("button", { name: /Add/ }));
    expect(screen.getByRole("alert").textContent).toContain("valid CIDR");
    fireEvent.change(input, { target: { value: "10.0.0.0/8" } });
    fireEvent.click(screen.getByRole("button", { name: /Add/ }));
    expect(onChange).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ cidr: "10.0.0.0/8" })]));
  });
});

describe("DeviceSessionList", () => {
  it("keeps the current session and revokes others", () => {
    const onChange = vi.fn();
    render(<DeviceSessionList onChange={onChange} />);
    expect(screen.getByText("This device")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("button", { name: /Revoke/ })[0]);
    expect(screen.queryByText("MacBook Pro")).toBeNull();
    expect(onChange).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ id: "s1" })]));
  });
});

describe("DataExportPanel", () => {
  it("requests a new export", () => {
    const onRequest = vi.fn();
    const onChange = vi.fn();
    render(<DataExportPanel onRequest={onRequest} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Request export/ }));
    expect(onRequest).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalled();
    expect(screen.getAllByRole("button", { name: /Download/ })).toHaveLength(3);
  });
});

describe("BackupRestoreList", () => {
  it("requires a confirm before restoring", () => {
    const onRestore = vi.fn();
    render(<BackupRestoreList onRestore={onRestore} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Restore" })[0]);
    expect(onRestore).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: /Confirm restore/ }));
    expect(onRestore).toHaveBeenCalledWith("b1");
  });
});
