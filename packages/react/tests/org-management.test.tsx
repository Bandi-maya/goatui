import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  OrgSwitcherMenu,
  MemberRow,
  PendingInviteRow,
  SeatUsageMeter,
  RolePermissionRow,
  SsoStatusCard,
  ApiKeyRow,
  DomainVerificationCard,
  AuditExportCard,
  OwnerTransferConfirm,
  DepartmentTreeNode,
  WorkspaceDeleteConfirm,
} from "../src";

describe("OrgSwitcherMenu", () => {
  it("opens the menu with plan badges and switches org", () => {
    const onSwitch = vi.fn();
    render(<OrgSwitcherMenu onSwitch={onSwitch} onCreateOrg={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: /Acme Studio/ }));
    expect(screen.getByRole("menu")).toBeTruthy();
    expect(screen.getByText("Free")).toBeTruthy();
    fireEvent.click(screen.getByRole("menuitem", { name: /Side Projects/ }));
    expect(onSwitch).toHaveBeenCalledWith("side");
  });
});

describe("MemberRow", () => {
  it("changes role and removes", () => {
    const onRoleChange = vi.fn();
    const onRemove = vi.fn();
    render(<MemberRow onRoleChange={onRoleChange} onRemove={onRemove} />);
    expect(screen.getByText("Active 2h ago")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Role for Aarav Sharma"), { target: { value: "member" } });
    expect(onRoleChange).toHaveBeenCalledWith("member");
    fireEvent.click(screen.getByLabelText("Remove Aarav Sharma"));
    expect(onRemove).toHaveBeenCalled();
  });
});

describe("PendingInviteRow", () => {
  it("resends and revokes", () => {
    const onResend = vi.fn();
    const onRevoke = vi.fn();
    render(<PendingInviteRow onResend={onResend} onRevoke={onRevoke} />);
    expect(screen.getByText("Pending")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Resend" }));
    expect(onResend).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Revoke" }));
    expect(onRevoke).toHaveBeenCalled();
  });
});

describe("SeatUsageMeter", () => {
  it("shows usage and the upgrade nudge near full", () => {
    const onUpgrade = vi.fn();
    render(<SeatUsageMeter used={12} total={15} onUpgrade={onUpgrade} />);
    expect(screen.getByTestId("seat-count").textContent).toBe("12 of 15 used");
    fireEvent.click(screen.getByRole("button", { name: "Upgrade plan" }));
    expect(onUpgrade).toHaveBeenCalled();
  });

  it("hides the nudge below the threshold", () => {
    render(<SeatUsageMeter used={4} total={15} onUpgrade={() => {}} />);
    expect(screen.queryByRole("button", { name: "Upgrade plan" })).toBeNull();
  });
});

describe("RolePermissionRow", () => {
  it("renders grants and toggles a cell", () => {
    const onToggle = vi.fn();
    render(<RolePermissionRow granted={["owner"]} onToggle={onToggle} />);
    const adminCell = screen.getByRole("checkbox", { name: "Manage billing - Admin" });
    expect(adminCell.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(adminCell);
    expect(onToggle).toHaveBeenCalledWith("admin", ["owner", "admin"]);
  });
});

describe("SsoStatusCard", () => {
  it("shows connected status with domain and disables", () => {
    const onDisable = vi.fn();
    render(<SsoStatusCard onConfigure={() => {}} onDisable={onDisable} />);
    expect(screen.getByTestId("sso-status").getAttribute("data-status")).toBe("connected");
    expect(screen.getByText(/acme.dev/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Disable" }));
    expect(onDisable).toHaveBeenCalled();
  });
});

describe("ApiKeyRow", () => {
  it("masks by default, reveals, and copies the full key", () => {
    const onCopy = vi.fn();
    render(<ApiKeyRow apiKey="goat_sk_live_9f3k2m8xqp1z" onCopy={onCopy} />);
    expect(screen.getByTestId("api-key-value").textContent).not.toContain("9f3k2m8xqp1z");
    expect(screen.getByTestId("api-key-value").textContent).toContain("qp1z");
    fireEvent.click(screen.getByLabelText("Reveal key"));
    expect(screen.getByTestId("api-key-value").textContent).toBe("goat_sk_live_9f3k2m8xqp1z");
    fireEvent.click(screen.getByLabelText("Copy CI deploy key"));
    expect(onCopy).toHaveBeenCalledWith("goat_sk_live_9f3k2m8xqp1z");
  });
});

describe("DomainVerificationCard", () => {
  it("shows steps and fires verify", () => {
    const onVerify = vi.fn();
    render(<DomainVerificationCard onVerify={onVerify} />);
    expect(screen.getByText("Verify acme.dev")).toBeTruthy();
    expect(screen.getByText("goat-verify=9f3k2m")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Verify now" }));
    expect(onVerify).toHaveBeenCalled();
  });
});

describe("AuditExportCard", () => {
  it("requests an export for the chosen range", () => {
    const onRequest = vi.fn();
    render(<AuditExportCard onRequest={onRequest} />);
    fireEvent.change(screen.getByLabelText("Export range"), { target: { value: "90d" } });
    fireEvent.click(screen.getByRole("button", { name: "Request export" }));
    expect(onRequest).toHaveBeenCalledWith("90d");
  });

  it("offers download when ready", () => {
    const onDownload = vi.fn();
    render(<AuditExportCard status="ready" onDownload={onDownload} />);
    fireEvent.click(screen.getByRole("button", { name: /Download/ }));
    expect(onDownload).toHaveBeenCalled();
  });
});

describe("OwnerTransferConfirm", () => {
  it("transfers via the wrapped severity dialog", () => {
    const onTransfer = vi.fn();
    render(<OwnerTransferConfirm open newOwner="Priya Nair" onTransfer={onTransfer} />);
    expect(screen.getByRole("alertdialog").getAttribute("data-severity")).toBe("warning");
    expect(screen.getByText(/Make Priya Nair the billing owner/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Transfer ownership" }));
    expect(onTransfer).toHaveBeenCalled();
  });
});

describe("DepartmentTreeNode", () => {
  it("expands children and selects with count badge", () => {
    const onSelect = vi.fn();
    render(
      <DepartmentTreeNode name="Engineering" count={24} onSelect={onSelect}>
        <DepartmentTreeNode name="Platform" count={9} depth={1} />
      </DepartmentTreeNode>,
    );
    expect(screen.getByText("Platform")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Collapse Engineering"));
    expect(screen.queryByText("Platform")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Engineering" }));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("WorkspaceDeleteConfirm", () => {
  it("requires typing the workspace name before delete", () => {
    const onDelete = vi.fn();
    render(<WorkspaceDeleteConfirm open workspaceName="acme-studio" onDelete={onDelete} />);
    const del = screen.getByRole("button", { name: "Delete workspace" }) as HTMLButtonElement;
    expect(del.disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Confirmation phrase"), { target: { value: "acme-studio" } });
    expect(del.disabled).toBe(false);
    fireEvent.click(del);
    expect(onDelete).toHaveBeenCalled();
  });
});
