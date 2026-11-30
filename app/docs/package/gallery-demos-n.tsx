"use client";

import * as React from "react";
import { FileConflictBody, FileCrumbDrop, FileCsvMapRow, FileExportJobRow, FileImportPreview, FileQuotaMeter, FileRenamePreview, FileSharedRow, FileTrashRow, FileTypeChip, FileUploadRow, FileVersionRow, fileSuggestField } from "@goatui/react";

const FIELDS = [{ id: "email", label: "Email" }, { id: "name", label: "Full name" }, { id: "phone", label: "Phone" }];
const DAY = 86_400_000;

function MapDemo() {
  const headers = [["E-mail", "asha@example.com"], ["Full Name", "Asha Rao"], ["City", "Pune"]];
  const [v, setV] = React.useState<string[]>(headers.map(([h]) => fileSuggestField(h, FIELDS)));
  return <div className="max-w-xl divide-y divide-border">{headers.map(([h, s], i) => <FileCsvMapRow key={h} header={h} sample={s} fields={FIELDS} value={v[i]} onChange={(id) => setV((x) => x.map((y, j) => (j === i ? id : y)))} />)}</div>;
}
function UploadDemo() {
  const [p, setP] = React.useState(35);
  const [s, setS] = React.useState<"uploading" | "failed" | "canceled">("uploading");
  React.useEffect(() => {
    if (s !== "uploading") return;
    const id = setInterval(() => setP((x) => (x >= 100 ? 0 : x + 5)), 700);
    return () => clearInterval(id);
  }, [s]);
  return <div className="max-w-md divide-y divide-border">
    <FileUploadRow name="photos.zip" size={24_000_000} progress={p} status={s} onCancel={() => setS("canceled")} onRetry={() => { setP(0); setS("uploading"); }} />
    <FileUploadRow name="notes.pdf" size={310_000} status="failed" error="Network error" onRetry={() => {}} />
    <FileUploadRow name="logo.png" size={48_000} status="done" />
  </div>;
}
function RenameDemo() {
  const [p, setP] = React.useState("trip-{n}{ext}");
  return <div className="max-w-md"><FileRenamePreview names={["IMG_0412.jpg", "IMG_0413.jpg", "IMG_0414.jpg"]} pattern={p} onPatternChange={setP} onApply={() => {}} pad={2} /></div>;
}
function CrumbDemo() {
  const [path, setPath] = React.useState([{ id: "root", name: "Files" }, { id: "proj", name: "Projects" }, { id: "q4", name: "Q4 plans" }]);
  const [msg, setMsg] = React.useState("Drag a file onto Projects.");
  return <div className="grid gap-2"><FileCrumbDrop path={path} onNavigate={(id) => setPath((p) => p.slice(0, p.findIndex((c) => c.id === id) + 1))} onDropTo={(id) => setMsg(`Dropped on ${path.find((c) => c.id === id)?.name}`)} /><p className="text-xs text-muted-foreground">{msg}</p></div>;
}

/** Demos keyed by docs slug: data import and file handling. */
export const GALLERY_DEMOS_N: Record<string, () => React.ReactElement> = {
  "file-csv-map-row": () => <MapDemo />,
  "file-import-preview": () => <div className="max-w-lg"><FileImportPreview columns={["Name", "Email", "Phone"]} rows={[["Asha Rao", "asha@example.com", "98765 43210"], ["Ravi K", "ravi.example.com", "98765 43211"], ["Meera S", "meera@example.com", "abc"]]} errors={[{ row: 1, col: 1, message: "Not an email address" }, { row: 2, col: 2, message: "Not a phone number" }]} /></div>,
  "file-upload-row": () => <UploadDemo />,
  "file-type-chip": () => <div className="flex flex-wrap gap-2"><FileTypeChip name="Quarterly report.pdf" size={1_500_000} /><FileTypeChip name="data.csv" size={82_000} /><FileTypeChip name="README" /></div>,
  "file-conflict-body": () => <div className="max-w-md"><FileConflictBody name="notes.txt" existing={{ size: 1200, modified: "Nov 1, 4:10 PM" }} incoming={{ size: 2400, modified: "Today, 9:05 AM" }} showApplyAll onChoose={() => {}} /></div>,
  "file-export-job-row": () => <div className="max-w-md divide-y divide-border"><FileExportJobRow name="orders.csv" status="running" progress={61} /><FileExportJobRow name="customers.csv" status="ready" downloadHref="#" note="Link expires in 7 days" /><FileExportJobRow name="audit.csv" status="failed" onRetry={() => {}} /></div>,
  "file-quota-meter": () => <div className="max-w-md"><FileQuotaMeter total={10_000_000_000} folders={[{ id: "p", name: "Photos", bytes: 4_200_000_000 }, { id: "d", name: "Documents", bytes: 1_800_000_000 }, { id: "v", name: "Videos", bytes: 900_000_000 }, { id: "o", name: "Other", bytes: 150_000_000 }]} /></div>,
  "file-version-row": () => <div className="max-w-md divide-y divide-border"><FileVersionRow label="Version 3" time="Today, 4:10 PM" author="Asha" size={24_000} current onDownload={() => {}} /><FileVersionRow label="Version 2" time="Yesterday" author="Ravi" size={22_500} onDownload={() => {}} onRestore={() => {}} /></div>,
  "file-rename-preview": () => <RenameDemo />,
  "file-crumb-drop": () => <CrumbDemo />,
  "file-shared-row": () => <div className="grid max-w-md gap-3"><FileSharedRow max={2} onManage={() => {}} people={[{ id: "1", name: "Asha Rao" }, { id: "2", name: "Ravi K" }, { id: "3", name: "Meera S" }, { id: "4", name: "Dev P" }]} /><FileSharedRow people={[]} onManage={() => {}} /></div>,
  "file-trash-row": () => { const now = new Date(); return <div className="max-w-md divide-y divide-border"><FileTrashRow name="old-plan.doc" size={52_000} deletedAt={new Date(now.getTime() - 5 * DAY)} onRestore={() => {}} onDeleteForever={() => {}} /><FileTrashRow name="draft.txt" size={3_000} deletedAt={new Date(now.getTime() - 28 * DAY)} onRestore={() => {}} onDeleteForever={() => {}} /></div>; },
};
