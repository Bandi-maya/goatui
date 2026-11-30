"use client";

import * as React from "react";
import {
  AnnouncementComposerStrip, AuditLogRow, BanConfirmCard, ContentReviewCard, FlagRolloutRow, HealthTile, ImpersonationBanner, ImportResultRow,
  InviteCodeRow, PermissionCell, ReportQueueRow, TenantUsageRow,
} from "@goatui/react";

const Matrix = () => {
  const roles = ["Viewer", "Editor", "Admin"], perms = ["Read", "Edit", "Delete"];
  return <table className="text-sm"><thead><tr><th className="p-1" />{perms.map((p) => <th key={p} className="p-1 text-xs font-medium text-muted-foreground">{p}</th>)}</tr></thead><tbody>{roles.map((r, i) => <tr key={r}><th scope="row" className="pr-3 text-left text-sm font-medium text-foreground">{r}</th>{perms.map((p, k) => <td key={p} className="p-1"><PermissionCell role={r} permission={p} defaultValue={i === 2 ? "allow" : i === 1 && k < 2 ? "allow" : k === 0 ? "allow" : "inherit"} /></td>)}</tr>)}</tbody></table>;
};

export const ADMIN_DEMOS: Record<string, () => React.ReactElement> = {
  "audit-log-row": () => <div className="flex w-full max-w-xl flex-col gap-2"><AuditLogRow defaultOpen actor="Maya" action="changed the role of" target="dev@x.io" time="14:02" origin="10.0.0.4, Chrome" changes={[{ field: "Role", before: "Viewer", after: "Editor" }, { field: "Team", before: "None", after: "Billing" }]} /><AuditLogRow actor="Sam" action="deleted API key" target="key_live_9f" time="13:40" /></div>,
  "permission-cell": () => <Matrix />,
  "ban-confirm-card": () => <BanConfirmCard username="spammer42" reasons={["Spam", "Harassment", "Fake account"]} />,
  "report-queue-row": () => <div className="flex w-full max-w-xl flex-col gap-2"><ReportQueueRow title="Comment on post 1204" kind="Comment" severity="critical" reports={7} age="4 min" onOpen={() => undefined} onAssign={() => undefined} onDismiss={() => undefined} /><ReportQueueRow title="Profile photo, user 88" kind="Image" severity="medium" reports={1} age="2 h" assignee="Lee" onOpen={() => undefined} onAssign={() => undefined} /><ReportQueueRow title="Listing 77" kind="Listing" severity="low" reports={2} age="1 d" /></div>,
  "content-review-card": () => <ContentReviewCard content="Nobody wants you here. Just leave and stop posting." author="user9132" rule="Harassment" ruleText="Do not target people with insults or attempts to drive them away from the community." reporterNote="Keeps replying to every post I make." />,
  "flag-rollout-row": () => <div className="flex w-full max-w-2xl flex-col gap-2"><FlagRolloutRow flagKey="checkout.new-flow" environment="production" description="One page checkout" defaultEnabled defaultRollout={35} /><FlagRolloutRow flagKey="search.semantic" environment="staging" description="Vector search" defaultRollout={0} /></div>,
  "health-tile": () => <div className="flex flex-wrap gap-3"><HealthTile name="API" state="healthy" metric="182 ms" metricLabel="p95 latency" history={[4, 5, 4, 6, 5, 4, 5, 4]} /><HealthTile name="Queue" state="degraded" metric="2.4k" metricLabel="jobs waiting" history={[2, 3, 5, 6, 8, 9, 10, 12]} note="Workers scaling up" /><HealthTile name="Search" state="down" metric="0%" metricLabel="requests served" history={[9, 9, 8, 4, 1, 0, 0, 0]} /></div>,
  "invite-code-row": () => <div className="flex w-full max-w-xl flex-col gap-2"><InviteCodeRow code="JOIN-7QX2" used={3} max={10} role="Editor" expires="Expires 12 Dec" onRevoke={() => undefined} /><InviteCodeRow code="TEAM-0001" used={25} max={25} /><InviteCodeRow code="OLD-4412" used={2} revoked /></div>,
  "import-result-row": () => <div className="flex w-full max-w-xl flex-col gap-2"><ImportResultRow fileName="users-nov.csv" created={412} updated={38} failed={3} finished="14:10" errors={[{ line: 14, message: "Invalid email address" }, { line: 87, message: "Role not found: Owner" }, { line: 203, message: "Duplicate email in file" }]} onDownloadErrors={() => undefined} /><ImportResultRow fileName="team-b.csv" created={60} updated={0} failed={0} /></div>,
  "impersonation-banner": () => <ImpersonationBanner className="w-full max-w-2xl rounded-md" userName="Dev Rao" admin="Maya Bandi" secondsLeft={285} />,
  "tenant-usage-row": () => <div className="flex w-full max-w-2xl flex-col gap-2"><TenantUsageRow tenant="Acme Corp" plan="Scale" calls={1240000} quota={1000000} throttled={5400} daily={[4, 5, 6, 5, 7, 9, 8]} onOpen={() => undefined} /><TenantUsageRow tenant="Northwind" plan="Pro" calls={410000} quota={500000} throttled={12} daily={[3, 3, 4, 4, 5, 5, 6]} /><TenantUsageRow tenant="Globex" plan="Free" calls={8000} quota={100000} daily={[1, 1, 2, 1, 1, 2, 1]} /></div>,
  "announcement-composer-strip": () => <AnnouncementComposerStrip audiences={["All users", "Admins only", "Free plan"]} />,
};
