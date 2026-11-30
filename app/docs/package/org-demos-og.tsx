"use client";

import * as React from "react";
import {
  ApiKeyRow,
  AuditExportCard,
  DepartmentTreeNode,
  DomainVerificationCard,
  MemberRow,
  OrgSwitcherMenu,
  OwnerTransferConfirm,
  PendingInviteRow,
  RolePermissionRow,
  SeatUsageMeter,
  SsoStatusCard,
  WorkspaceDeleteConfirm,
} from "@goatui/react";

/* Live demos for the team and org extras set (worker C). Separate file so
   parallel workers never collide on demos.tsx. */
export function OrgDemosOg() {
  const [transfer, setTransfer] = React.useState(false);
  const [del, setDel] = React.useState(false);
  const [granted, setGranted] = React.useState(["owner"]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <OrgSwitcherMenu onSwitch={() => {}} onCreateOrg={() => {}} />
      <SeatUsageMeter onUpgrade={() => {}} />
      <MemberRow onRoleChange={() => {}} onRemove={() => {}} />
      <PendingInviteRow onResend={() => {}} onRevoke={() => {}} />
      <div className="rounded-xl border border-border lg:col-span-2">
        <RolePermissionRow granted={granted} onToggle={(_r, next) => setGranted(next)} />
        <RolePermissionRow permission="Invite members" granted={["owner", "admin"]} />
      </div>
      <SsoStatusCard onConfigure={() => {}} onDisable={() => {}} />
      <ApiKeyRow onCopy={() => {}} onRevoke={() => {}} />
      <DomainVerificationCard onVerify={() => {}} />
      <AuditExportCard onRequest={() => {}} />
      <div>
        <DepartmentTreeNode name="Engineering" count={24} onSelect={() => {}}>
          <DepartmentTreeNode name="Platform" count={9} depth={1} onSelect={() => {}} />
        </DepartmentTreeNode>
      </div>
      <div className="flex gap-3">
        <button onClick={() => setTransfer(true)} className="rounded-md border border-border px-3 py-1.5 text-sm">Transfer ownership</button>
        <button onClick={() => setDel(true)} className="rounded-md border border-border px-3 py-1.5 text-sm">Delete workspace</button>
      </div>
      <OwnerTransferConfirm open={transfer} onOpenChange={setTransfer} onTransfer={() => {}} />
      <WorkspaceDeleteConfirm open={del} onOpenChange={setDel} onDelete={() => {}} />
    </div>
  );
}
